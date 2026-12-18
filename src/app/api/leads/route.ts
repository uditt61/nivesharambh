import { NextRequest, NextResponse } from 'next/server';
import { connection } from 'next/server';
import { deleteLead, getLeads, saveLead, type LeadFormType } from '@/lib/leads-store';
import { isAdminAuthenticated } from '@/lib/admin-auth';

const VALID_TYPES: ReadonlySet<LeadFormType> = new Set([
  'contact',
  'sip',
  'demat',
  'refer',
  'partner',
  'career',
  'angel-one-ap',
]);

const CONFIRMATION_MESSAGES: Record<LeadFormType, (name: string) => string> = {
  contact: (name) =>
    `Thank you, ${name}. Our client support desk will reach out within one business day.`,
  sip: (name) =>
    `Thank you, ${name}! Your SIP starter request is registered. Our mutual fund desk will connect shortly.`,
  demat: (name) =>
    `Thank you, ${name}! Your Demat onboarding request has been received. Our team will assist you with KYC.`,
  refer: (name) =>
    `Thank you, ${name}! You are enrolled in the Nivesharambh Refer & Earn partner programme.`,
  partner: (name) =>
    `Thank you, ${name}! Our MFD & Partner onboarding desk will contact you shortly.`,
  career: (name) =>
    `Thank you, ${name}! Your application has been received by the Nivesharambh people team.`,
  'angel-one-ap': (name) =>
    `Thank you, ${name}! Your Angel One Authorised Person enquiry has been received by our partner desk.`,
};

function sanitizeString(value: unknown, maxLen = 500): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function isValidEmail(email: string): boolean {
  if (!email) return true;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function GET(request: NextRequest) {
  await connection();
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ success: false, message: 'Unauthorized.' }, { status: 401 });
  }
  const type = request.nextUrl.searchParams.get('type') || 'all';
  const leads = await getLeads(type);
  return NextResponse.json({ success: true, count: leads.length, leads });
}

export async function DELETE(request: NextRequest) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ success: false, message: 'Unauthorized.' }, { status: 401 });
  }
  const id = request.nextUrl.searchParams.get('id') || '';
  if (!id) {
    return NextResponse.json({ success: false, message: 'Missing lead id.' }, { status: 400 });
  }
  const deleted = await deleteLead(id);
  return NextResponse.json({ success: deleted }, { status: deleted ? 200 : 404 });
}

export async function POST(request: NextRequest) {
  let rawBody: Record<string, unknown> = {};

  const contentType = request.headers.get('content-type') || '';
  try {
    if (contentType.includes('application/json')) {
      const json = await request.json();
      if (json && typeof json === 'object') {
        rawBody = json as Record<string, unknown>;
      }
    } else {
      const formData = await request.formData();
      formData.forEach((val, key) => {
        if (typeof val === 'string') {
          rawBody[key] = val;
        }
      });
    }
  } catch {
    return NextResponse.json(
      { success: false, message: 'Invalid request payload.' },
      { status: 400 }
    );
  }

  // Honeypot spam protection
  const honeypotFields = ['website', 'demat_website', 'sip_company', 'honeypot'];
  for (const field of honeypotFields) {
    if (sanitizeString(rawBody[field], 100) !== '') {
      return NextResponse.json(
        { success: false, message: 'Spam check failed.' },
        { status: 400 }
      );
    }
  }

  const rawType = sanitizeString(rawBody.formType || rawBody.form_type || 'contact', 40) as LeadFormType;
  const formType: LeadFormType = VALID_TYPES.has(rawType) ? rawType : 'contact';

  const fullName = sanitizeString(
    rawBody.fullName ||
      rawBody.full_name ||
      rawBody.name ||
      rawBody.demat_name ||
      rawBody.sip_name ||
      rawBody.pw_name,
    150
  );

  const mobile = sanitizeString(
    rawBody.mobile ||
      rawBody.phone ||
      rawBody.demat_mobile ||
      rawBody.sip_mobile ||
      rawBody.pw_mobile,
    40
  );

  const email = sanitizeString(
    rawBody.email || rawBody.demat_email || rawBody.sip_email || rawBody.pw_email,
    150
  );

  const city = sanitizeString(rawBody.city || rawBody.pw_city, 120);

  const subject = sanitizeString(
    rawBody.subject ||
      rawBody.topic ||
      rawBody.sip_goal ||
      rawBody.opportunity ||
      rawBody.occupation ||
      rawBody.pw_arn ||
      formType,
    180
  );

  if (!fullName) {
    return NextResponse.json(
      { success: false, message: 'Please enter your full name.' },
      { status: 422 }
    );
  }

  if (!mobile && !email) {
    return NextResponse.json(
      { success: false, message: 'Please provide a mobile number or email address.' },
      { status: 422 }
    );
  }

  if (email && !isValidEmail(email)) {
    return NextResponse.json(
      { success: false, message: 'Please enter a valid email address.' },
      { status: 422 }
    );
  }

  const excludedKeys = new Set([
    'formType',
    'form_type',
    'website',
    'demat_website',
    'sip_company',
    'honeypot',
  ]);

  const cleanPayload: Record<string, string> = {};
  for (const [k, v] of Object.entries(rawBody)) {
    if (excludedKeys.has(k)) continue;
    const str = sanitizeString(v, 1000);
    if (str !== '') {
      cleanPayload[k] = str;
    }
  }

  const saved = await saveLead({
    formType,
    fullName,
    mobile,
    email,
    city,
    subject,
    payload: cleanPayload,
  });

  const messageBuilder = CONFIRMATION_MESSAGES[formType] || CONFIRMATION_MESSAGES.contact;

  return NextResponse.json(
    {
      success: true,
      leadId: saved.id,
      message: messageBuilder(fullName),
    },
    { status: 201 }
  );
}
