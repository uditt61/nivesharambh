import crypto from 'node:crypto';
import { cookies } from 'next/headers';

export const ADMIN_COOKIE_NAME = 'na_admin_session';
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7; // 7 days

function getAdminUsername(): string {
  return (process.env.ADMIN_USERNAME || 'admin').trim();
}

function getAdminPassword(): string {
  return (process.env.ADMIN_PASSWORD || 'NiveshAdmin@2026').trim();
}

function getSessionSecret(): string {
  return (
    process.env.ADMIN_SESSION_SECRET ||
    `na-secret-${getAdminUsername()}-${getAdminPassword()}`
  );
}

function signPayload(payloadB64: string): string {
  return crypto.createHmac('sha256', getSessionSecret()).update(payloadB64).digest('base64url');
}

export function verifyAdminCredentials(username: string, password: string): boolean {
  const expectedUser = getAdminUsername();
  const expectedPass = getAdminPassword();

  const uBuf = Buffer.from(username.trim());
  const euBuf = Buffer.from(expectedUser);
  const pBuf = Buffer.from(password);
  const epBuf = Buffer.from(expectedPass);

  const userOk = uBuf.length === euBuf.length && crypto.timingSafeEqual(uBuf, euBuf);
  const passOk = pBuf.length === epBuf.length && crypto.timingSafeEqual(pBuf, epBuf);
  return userOk && passOk;
}

export function createSessionToken(username: string): string {
  const exp = Math.floor(Date.now() / 1000) + SESSION_MAX_AGE_SECONDS;
  const payloadB64 = Buffer.from(JSON.stringify({ u: username, exp })).toString('base64url');
  const sig = signPayload(payloadB64);
  return `${payloadB64}.${sig}`;
}

export function verifySessionToken(token: string | undefined): boolean {
  if (!token || !token.includes('.')) return false;
  const [payloadB64, sig] = token.split('.', 2);
  if (!payloadB64 || !sig) return false;

  const expectedSig = signPayload(payloadB64);
  const sBuf = Buffer.from(sig);
  const eBuf = Buffer.from(expectedSig);
  if (sBuf.length !== eBuf.length || !crypto.timingSafeEqual(sBuf, eBuf)) {
    return false;
  }

  try {
    const parsed = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf-8')) as {
      exp?: number;
    };
    return typeof parsed.exp === 'number' && parsed.exp > Math.floor(Date.now() / 1000);
  } catch {
    return false;
  }
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const store = await cookies();
  const token = store.get(ADMIN_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

export const ADMIN_COOKIE_OPTIONS = {
  httpOnly: true,
  sameSite: 'lax' as const,
  secure: process.env.NODE_ENV === 'production',
  path: '/',
  maxAge: SESSION_MAX_AGE_SECONDS,
};
