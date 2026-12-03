import { NextRequest, NextResponse } from 'next/server';
import { connection } from 'next/server';
import { revalidatePath, revalidateTag } from 'next/cache';
import { isAdminAuthenticated } from '@/lib/admin-auth';
import {
  derivePhoneRaw,
  readSiteSettingsUncached,
  saveSiteSettings,
} from '@/lib/site-settings-store';
import type { SiteSettings } from '@/data/site-defaults';

export async function GET() {
  await connection();
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ success: false, message: 'Unauthorized.' }, { status: 401 });
  }

  const settings = await readSiteSettingsUncached();
  return NextResponse.json({ success: true, settings });
}

export async function PUT(request: NextRequest) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ success: false, message: 'Unauthorized.' }, { status: 401 });
  }

  try {
    const body = (await request.json()) as Partial<SiteSettings>;
    if (!body || typeof body !== 'object') {
      return NextResponse.json(
        { success: false, message: 'Invalid settings payload.' },
        { status: 400 }
      );
    }

    if (typeof body.email === 'string' && body.email.trim()) {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email.trim())) {
        return NextResponse.json(
          { success: false, message: 'Please provide a valid email address.' },
          { status: 422 }
        );
      }
    }

    const patch: Partial<SiteSettings> = {
      ...body,
      phoneRaw:
        typeof body.phone === 'string' && body.phone.trim() && !body.phoneRaw
          ? derivePhoneRaw(body.phone)
          : body.phoneRaw,
    };

    const updated = await saveSiteSettings(patch);
    revalidateTag('site-settings', 'max');
    revalidatePath('/', 'layout');
    revalidatePath('/angel-one-authorised-person');

    return NextResponse.json({
      success: true,
      message: 'Website details saved and published.',
      settings: updated,
    });
  } catch {
    return NextResponse.json(
      { success: false, message: 'Unable to save settings right now.' },
      { status: 500 }
    );
  }
}
