import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { ensureDatabaseSchema, getSql, isDatabaseConfigured } from '@/lib/db';

export type LeadFormType =
  | 'contact'
  | 'sip'
  | 'demat'
  | 'refer'
  | 'partner'
  | 'career'
  | 'angel-one-ap';

export interface LeadRecord {
  id: string;
  formType: LeadFormType;
  fullName: string;
  mobile: string;
  email: string;
  city: string;
  subject: string;
  payload: Record<string, string>;
  createdAt: string;
}

const PRIMARY_DATA_DIR = path.join(process.cwd(), 'data');
const PRIMARY_FILE = path.join(PRIMARY_DATA_DIR, 'leads.json');
const FALLBACK_FILE = path.join('/tmp', 'nivesharambh-leads.json');

let memoryFallback: LeadRecord[] = [];

async function resolveReadablePath(): Promise<string | null> {
  for (const candidate of [PRIMARY_FILE, FALLBACK_FILE]) {
    try {
      await fs.access(/*turbopackIgnore: true*/ candidate);
      return candidate;
    } catch {
      // Try next path
    }
  }
  return null;
}

interface LeadDbRow {
  id: string;
  form_type: string;
  full_name: string;
  mobile: string;
  email: string;
  city: string;
  subject: string;
  payload: Record<string, string> | string;
  created_at: Date | string;
}

function mapRowToLead(row: LeadDbRow): LeadRecord {
  let payload: Record<string, string> = {};
  if (typeof row.payload === 'string') {
    try {
      payload = JSON.parse(row.payload) as Record<string, string>;
    } catch {
      payload = {};
    }
  } else if (row.payload && typeof row.payload === 'object') {
    payload = row.payload;
  }

  return {
    id: row.id,
    formType: row.form_type as LeadFormType,
    fullName: row.full_name,
    mobile: row.mobile,
    email: row.email,
    city: row.city,
    subject: row.subject,
    payload,
    createdAt:
      row.created_at instanceof Date ? row.created_at.toISOString() : String(row.created_at),
  };
}

export async function getLeads(formTypeFilter?: string): Promise<LeadRecord[]> {
  if (isDatabaseConfigured()) {
    await ensureDatabaseSchema();
    const sql = getSql();
    const hasFilter = Boolean(formTypeFilter && formTypeFilter !== 'all');
    const rows = hasFilter
      ? await sql<LeadDbRow[]>`
          SELECT id, form_type, full_name, mobile, email, city, subject, payload, created_at
          FROM na_leads
          WHERE form_type = ${formTypeFilter!}
          ORDER BY created_at DESC
          LIMIT 500
        `
      : await sql<LeadDbRow[]>`
          SELECT id, form_type, full_name, mobile, email, city, subject, payload, created_at
          FROM na_leads
          ORDER BY created_at DESC
          LIMIT 500
        `;
    return rows.map(mapRowToLead);
  }

  let records: LeadRecord[] = [];
  const filePath = await resolveReadablePath();

  if (filePath) {
    try {
      const raw = await fs.readFile(/*turbopackIgnore: true*/ filePath, 'utf-8');
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        records = parsed;
      }
    } catch {
      records = [...memoryFallback];
    }
  } else {
    records = [...memoryFallback];
  }

  const sorted = [...records].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  if (formTypeFilter && formTypeFilter !== 'all') {
    return sorted.filter((item) => item.formType === formTypeFilter);
  }
  return sorted;
}

export async function saveLead(input: Omit<LeadRecord, 'id' | 'createdAt'>): Promise<LeadRecord> {
  const record: LeadRecord = {
    id: crypto.randomUUID(),
    ...input,
    createdAt: new Date().toISOString(),
  };

  if (isDatabaseConfigured()) {
    await ensureDatabaseSchema();
    const sql = getSql();
    await sql`
      INSERT INTO na_leads (
        id, form_type, full_name, mobile, email, city, subject, payload, created_at
      )
      VALUES (
        ${record.id},
        ${record.formType},
        ${record.fullName},
        ${record.mobile},
        ${record.email},
        ${record.city},
        ${record.subject},
        ${JSON.stringify(record.payload)}::jsonb,
        ${record.createdAt}
      )
    `;
    await dispatchLeadNotifications(record);
    return record;
  }

  const existing = await getLeads();
  const updated = [record, ...existing].slice(0, 500);
  memoryFallback = updated;

  const serialized = JSON.stringify(updated, null, 2);

  try {
    await fs.mkdir(/*turbopackIgnore: true*/ PRIMARY_DATA_DIR, { recursive: true });
    await fs.writeFile(/*turbopackIgnore: true*/ PRIMARY_FILE, serialized, 'utf-8');
  } catch {
    try {
      await fs.writeFile(/*turbopackIgnore: true*/ FALLBACK_FILE, serialized, 'utf-8');
    } catch {
      // Retained in memoryFallback for read-only environments without /tmp write
    }
  }

  await dispatchLeadNotifications(record);
  return record;
}

export async function deleteLead(id: string): Promise<boolean> {
  if (isDatabaseConfigured()) {
    await ensureDatabaseSchema();
    const sql = getSql();
    const deleted = await sql<{ id: string }[]>`
      DELETE FROM na_leads
      WHERE id = ${id}
      RETURNING id
    `;
    return deleted.length > 0;
  }

  const existing = await getLeads();
  const filtered = existing.filter((item) => item.id !== id);
  if (filtered.length === existing.length) return false;

  memoryFallback = filtered;
  const serialized = JSON.stringify(filtered, null, 2);

  try {
    await fs.mkdir(/*turbopackIgnore: true*/ PRIMARY_DATA_DIR, { recursive: true });
    await fs.writeFile(/*turbopackIgnore: true*/ PRIMARY_FILE, serialized, 'utf-8');
  } catch {
    try {
      await fs.writeFile(/*turbopackIgnore: true*/ FALLBACK_FILE, serialized, 'utf-8');
    } catch {
      // keep memory fallback
    }
  }

  return true;
}

/**
 * Clean abstraction hook for external webhook / Resend email integration on Vercel.
 * Configure LEAD_WEBHOOK_URL or RESEND_API_KEY + LEAD_NOTIFY_EMAIL in environment variables.
 */
async function dispatchLeadNotifications(lead: LeadRecord): Promise<void> {
  const webhookUrl = process.env.LEAD_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(lead),
      });
    } catch {
      // Do not fail user lead capture if external webhook is unreachable
    }
  }

  const resendKey = process.env.RESEND_API_KEY;
  const notifyEmail = process.env.LEAD_NOTIFY_EMAIL || 'hello@nivesharambh.com';
  if (resendKey) {
    try {
      await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: process.env.RESEND_FROM_EMAIL || 'Nivesh Arambh <onboarding@resend.dev>',
          to: [notifyEmail],
          subject: `[Nivesh Arambh] New ${lead.formType.toUpperCase()} submission from ${lead.fullName}`,
          text: [
            `Form Type: ${lead.formType}`,
            `Name: ${lead.fullName}`,
            `Mobile: ${lead.mobile || 'N/A'}`,
            `Email: ${lead.email || 'N/A'}`,
            `City: ${lead.city || 'N/A'}`,
            `Subject: ${lead.subject || 'N/A'}`,
            `Submitted: ${lead.createdAt}`,
            '',
            JSON.stringify(lead.payload, null, 2),
          ].join('\n'),
        }),
      });
    } catch {
      // Do not fail user lead capture if email API is unreachable
    }
  }
}
