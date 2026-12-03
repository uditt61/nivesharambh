import { NextRequest, NextResponse } from 'next/server';
import {
  ADMIN_COOKIE_NAME,
  ADMIN_COOKIE_OPTIONS,
  createSessionToken,
  verifyAdminCredentials,
} from '@/lib/admin-auth';

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as { username?: string; password?: string };
    const username = typeof body.username === 'string' ? body.username : '';
    const password = typeof body.password === 'string' ? body.password : '';

    if (!verifyAdminCredentials(username, password)) {
      return NextResponse.json(
        { success: false, message: 'Invalid admin username or password.' },
        { status: 401 }
      );
    }

    const token = createSessionToken(username.trim());
    const response = NextResponse.json({ success: true });
    response.cookies.set(ADMIN_COOKIE_NAME, token, ADMIN_COOKIE_OPTIONS);
    return response;
  } catch {
    return NextResponse.json(
      { success: false, message: 'Invalid login payload.' },
      { status: 400 }
    );
  }
}
