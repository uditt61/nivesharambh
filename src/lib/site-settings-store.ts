import fs from 'node:fs/promises';
import path from 'node:path';
import { cacheLife, cacheTag } from 'next/cache';
import { ensureDatabaseSchema, getSql, isDatabaseConfigured } from '@/lib/db';
import {
  DEFAULT_ABOUT_GALLERY,
  DEFAULT_SITE_SETTINGS,
  type GalleryImage,
  type SiteSettings,
} from '@/data/site-defaults';

const PRIMARY_DATA_DIR = path.join(process.cwd(), 'data');
const PRIMARY_FILE = path.join(PRIMARY_DATA_DIR, 'site-settings.json');
const FALLBACK_FILE = path.join('/tmp', 'nivesharambh-site-settings.json');

const PRIMARY_UPLOAD_DIR = path.join(PRIMARY_DATA_DIR, 'uploads');
const FALLBACK_UPLOAD_DIR = path.join('/tmp', 'nivesharambh-uploads');

let memorySettings: SiteSettings | null = null;

function normalizeBrandName(text: string): string {
  return text
    .replace(/\bNIVESH\s+ARAMBH\b/g, 'NIVESHARAMBH')
    .replace(/\bNivesh\s+[Aa]rambh\b/g, 'Nivesharambh')
    .replace(/\bnivesh\s+arambh\b/gi, 'Nivesharambh')
    .replace(/\bAdvisory\b/g, 'Client')
    .replace(/\badvisory\b/g, 'client support')
    .replace(/\bResearch\b/g, 'Insights')
    .replace(/\bresearch\b/g, 'insights');
}

function normalizeArnNumber(val: unknown): string {
  const cleaned = cleanText(val, DEFAULT_SITE_SETTINGS.arnNumber, 120);
  if (/^ARN-(?:151993|XXXXXX)(?:\s*\(AMFI Registered\))?$/i.test(cleaned)) {
    return DEFAULT_SITE_SETTINGS.arnNumber;
  }
  return cleaned;
}

function normalizeOfficeAddress(val: unknown): string {
  const cleaned = cleanText(val, DEFAULT_SITE_SETTINGS.officeAddress, 300);
  if (/vijay nagar|301,\s*yeshwant niwas|452010|452003/i.test(cleaned)) {
    return DEFAULT_SITE_SETTINGS.officeAddress;
  }
  return cleaned;
}

function cleanText(val: unknown, fallback: string, maxLen = 300): string {
  if (typeof val !== 'string') return fallback;
  const trimmed = normalizeBrandName(val.trim()).slice(0, maxLen);
  return trimmed || fallback;
}

function cleanUrl(val: unknown, fallback: string): string {
  if (typeof val !== 'string') return fallback;
  const trimmed = val.trim().slice(0, 500);
  if (!trimmed) return '';
  if (
    trimmed.startsWith('https://') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('/')
  ) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

export function derivePhoneRaw(displayPhone: string): string {
  const cleaned = displayPhone.replace(/[^\d+]/g, '');
  return cleaned || DEFAULT_SITE_SETTINGS.phoneRaw;
}

function normalizeSettings(raw: Partial<SiteSettings> | null | undefined): SiteSettings {
  const input = raw ?? {};
  const phone = cleanText(input.phone, DEFAULT_SITE_SETTINGS.phone, 40);
  const phoneRaw =
    typeof input.phoneRaw === 'string' && input.phoneRaw.trim()
      ? input.phoneRaw.trim().replace(/[^\d+]/g, '').slice(0, 24)
      : derivePhoneRaw(phone);

  const rawSocial = input.social ?? DEFAULT_SITE_SETTINGS.social;
  const social = {
    whatsapp:
      typeof rawSocial.whatsapp === 'string'
        ? cleanUrl(rawSocial.whatsapp, '')
        : DEFAULT_SITE_SETTINGS.social.whatsapp,
    facebook:
      typeof rawSocial.facebook === 'string'
        ? cleanUrl(rawSocial.facebook, '')
        : DEFAULT_SITE_SETTINGS.social.facebook,
    x:
      typeof rawSocial.x === 'string'
        ? cleanUrl(rawSocial.x, '')
        : DEFAULT_SITE_SETTINGS.social.x,
    linkedin:
      typeof rawSocial.linkedin === 'string'
        ? cleanUrl(rawSocial.linkedin, '')
        : DEFAULT_SITE_SETTINGS.social.linkedin,
    instagram:
      typeof rawSocial.instagram === 'string'
        ? cleanUrl(rawSocial.instagram, '')
        : DEFAULT_SITE_SETTINGS.social.instagram,
    youtube:
      typeof rawSocial.youtube === 'string'
        ? cleanUrl(rawSocial.youtube, '')
        : DEFAULT_SITE_SETTINGS.social.youtube,
  };

  let aboutGallery: GalleryImage[] = DEFAULT_ABOUT_GALLERY;
  if (Array.isArray(input.aboutGallery) && input.aboutGallery.length > 0) {
    const valid = input.aboutGallery
      .filter(
        (item): item is GalleryImage =>
          Boolean(item) && typeof item.src === 'string' && item.src.trim().length > 0
      )
      .slice(0, 18)
      .map((item) => ({
        src: item.src.trim().slice(0, 500),
        alt: cleanText(item.alt, 'Nivesharambh Office Space', 140),
      }));
    if (valid.length > 0) aboutGallery = valid;
  }

  const rawAp = input.angelOneAp ?? DEFAULT_SITE_SETTINGS.angelOneAp;
  const angelOneAp = {
    companyName: cleanText(
      rawAp.companyName,
      DEFAULT_SITE_SETTINGS.angelOneAp.companyName,
      120
    ),
    displayName: cleanText(
      rawAp.displayName,
      DEFAULT_SITE_SETTINGS.angelOneAp.displayName,
      120
    ),
    nseCode: cleanText(rawAp.nseCode, DEFAULT_SITE_SETTINGS.angelOneAp.nseCode, 80),
    bseCode: cleanText(rawAp.bseCode, DEFAULT_SITE_SETTINGS.angelOneAp.bseCode, 80),
    mcxCode: cleanText(rawAp.mcxCode, DEFAULT_SITE_SETTINGS.angelOneAp.mcxCode, 80),
    heroKicker: cleanText(rawAp.heroKicker, DEFAULT_SITE_SETTINGS.angelOneAp.heroKicker, 120),
    heroTitlePrefix: cleanText(
      rawAp.heroTitlePrefix,
      DEFAULT_SITE_SETTINGS.angelOneAp.heroTitlePrefix,
      160
    ),
    heroTitleHighlight: cleanText(
      rawAp.heroTitleHighlight,
      DEFAULT_SITE_SETTINGS.angelOneAp.heroTitleHighlight,
      120
    ),
    heroSubtitle: cleanText(
      rawAp.heroSubtitle,
      DEFAULT_SITE_SETTINGS.angelOneAp.heroSubtitle,
      400
    ),
    connectHeadline: cleanText(
      rawAp.connectHeadline,
      DEFAULT_SITE_SETTINGS.angelOneAp.connectHeadline,
      160
    ),
    connectSubtext: /11000\+|11,000\+/i.test(String(rawAp.connectSubtext ?? ''))
      ? DEFAULT_SITE_SETTINGS.angelOneAp.connectSubtext
      : cleanText(
          rawAp.connectSubtext,
          DEFAULT_SITE_SETTINGS.angelOneAp.connectSubtext,
          240
        ),
    partnerDisclosure: cleanText(
      rawAp.partnerDisclosure,
      DEFAULT_SITE_SETTINGS.angelOneAp.partnerDisclosure,
      400
    ),
  };

  return {
    phone,
    phoneRaw,
    email: cleanText(input.email, DEFAULT_SITE_SETTINGS.email, 150),
    officeAddress: normalizeOfficeAddress(input.officeAddress),
    googleMapsUrl:
      typeof input.googleMapsUrl === 'string' && input.googleMapsUrl.trim()
        ? cleanUrl(input.googleMapsUrl, DEFAULT_SITE_SETTINGS.googleMapsUrl) ||
          DEFAULT_SITE_SETTINGS.googleMapsUrl
        : DEFAULT_SITE_SETTINGS.googleMapsUrl,
    officeHours: cleanText(input.officeHours, DEFAULT_SITE_SETTINGS.officeHours, 120),
    founderName: cleanText(input.founderName, DEFAULT_SITE_SETTINGS.founderName, 100),
    founderRole: /advisor|amfi-registered mutual fund distributor/i.test(
      String(input.founderRole ?? '')
    )
      ? DEFAULT_SITE_SETTINGS.founderRole
      : cleanText(input.founderRole, DEFAULT_SITE_SETTINGS.founderRole, 120),
    founderImage:
      typeof input.founderImage === 'string' && input.founderImage.trim()
        ? input.founderImage.trim().slice(0, 500)
        : DEFAULT_SITE_SETTINGS.founderImage,
    arnNumber: normalizeArnNumber(input.arnNumber),
    social,
    aboutGallery,
    angelOneAp,
    updatedAt:
      typeof input.updatedAt === 'string' && input.updatedAt
        ? input.updatedAt
        : DEFAULT_SITE_SETTINGS.updatedAt,
  };
}

async function resolveReadableSettingsPath(): Promise<string | null> {
  for (const candidate of [PRIMARY_FILE, FALLBACK_FILE]) {
    try {
      await fs.access(/*turbopackIgnore: true*/ candidate);
      return candidate;
    } catch {
      // try next
    }
  }
  return null;
}

export async function readSiteSettingsUncached(): Promise<SiteSettings> {
  if (isDatabaseConfigured()) {
    try {
      await ensureDatabaseSchema();
      const sql = getSql();
      const rows = await sql<{ data: Partial<SiteSettings> | string }[]>`
        SELECT data FROM na_site_settings WHERE id = 'default' LIMIT 1
      `;
      if (rows[0]) {
        const parsed =
          typeof rows[0].data === 'string'
            ? (JSON.parse(rows[0].data) as Partial<SiteSettings>)
            : rows[0].data;
        const normalized = normalizeSettings(parsed);
        memorySettings = normalized;
        return normalized;
      }
      return memorySettings ?? DEFAULT_SITE_SETTINGS;
    } catch {
      // Safe fallback during build or transient connection issue
    }
  }

  const filePath = await resolveReadableSettingsPath();
  if (filePath) {
    try {
      const raw = await fs.readFile(/*turbopackIgnore: true*/ filePath, 'utf-8');
      const parsed = JSON.parse(raw) as Partial<SiteSettings>;
      const normalized = normalizeSettings(parsed);
      memorySettings = normalized;
      return normalized;
    } catch {
      // fall through
    }
  }
  return memorySettings ?? DEFAULT_SITE_SETTINGS;
}

export async function getCachedSiteSettings(): Promise<SiteSettings> {
  'use cache';
  cacheTag('site-settings');
  cacheLife('hours');
  return readSiteSettingsUncached();
}

export async function saveSiteSettings(patch: Partial<SiteSettings>): Promise<SiteSettings> {
  const current = await readSiteSettingsUncached();
  const merged = normalizeSettings({
    ...current,
    ...patch,
    social: {
      ...current.social,
      ...(patch.social ?? {}),
    },
    angelOneAp: {
      ...current.angelOneAp,
      ...(patch.angelOneAp ?? {}),
    },
    updatedAt: new Date().toISOString(),
  });

  memorySettings = merged;
  const serialized = JSON.stringify(merged, null, 2);

  if (isDatabaseConfigured()) {
    await ensureDatabaseSchema();
    const sql = getSql();
    await sql`
      INSERT INTO na_site_settings (id, data, updated_at)
      VALUES ('default', ${serialized}::jsonb, NOW())
      ON CONFLICT (id) DO UPDATE
      SET data = EXCLUDED.data, updated_at = NOW()
    `;
    return merged;
  }

  try {
    await fs.mkdir(/*turbopackIgnore: true*/ PRIMARY_DATA_DIR, { recursive: true });
    await fs.writeFile(/*turbopackIgnore: true*/ PRIMARY_FILE, serialized, 'utf-8');
  } catch {
    try {
      await fs.writeFile(/*turbopackIgnore: true*/ FALLBACK_FILE, serialized, 'utf-8');
    } catch {
      // keep in memory fallback
    }
  }

  return merged;
}

export async function saveUploadedImage(
  fileName: string,
  buffer: Buffer,
  mimeType = 'image/webp'
): Promise<string> {
  const safeName = path.basename(fileName);

  if (isDatabaseConfigured()) {
    await ensureDatabaseSchema();
    const sql = getSql();
    await sql`
      INSERT INTO na_uploaded_images (filename, mime_type, bytes)
      VALUES (${safeName}, ${mimeType}, ${buffer})
      ON CONFLICT (filename) DO UPDATE
      SET mime_type = EXCLUDED.mime_type, bytes = EXCLUDED.bytes
    `;
    return `/api/uploads/${safeName}`;
  }

  try {
    await fs.mkdir(/*turbopackIgnore: true*/ PRIMARY_UPLOAD_DIR, { recursive: true });
    await fs.writeFile(path.join(/*turbopackIgnore: true*/ PRIMARY_UPLOAD_DIR, safeName), buffer);
  } catch {
    await fs.mkdir(/*turbopackIgnore: true*/ FALLBACK_UPLOAD_DIR, { recursive: true });
    await fs.writeFile(path.join(/*turbopackIgnore: true*/ FALLBACK_UPLOAD_DIR, safeName), buffer);
  }
  return `/api/uploads/${safeName}`;
}

export async function readUploadedImage(
  fileName: string
): Promise<{ buffer: Buffer; contentType: string } | null> {
  const safeName = path.basename(fileName);

  if (isDatabaseConfigured()) {
    await ensureDatabaseSchema();
    const sql = getSql();
    const rows = await sql<{ bytes: Uint8Array; mime_type: string }[]>`
      SELECT bytes, mime_type FROM na_uploaded_images WHERE filename = ${safeName} LIMIT 1
    `;
    if (rows[0]) {
      return {
        buffer: Buffer.from(rows[0].bytes),
        contentType: rows[0].mime_type || 'image/webp',
      };
    }
    return null;
  }

  const ext = safeName.split('.').pop()?.toLowerCase();
  const contentType =
    ext === 'png'
      ? 'image/png'
      : ext === 'jpg' || ext === 'jpeg'
        ? 'image/jpeg'
        : 'image/webp';

  try {
    const buf = await fs.readFile(path.join(/*turbopackIgnore: true*/ PRIMARY_UPLOAD_DIR, safeName));
    return { buffer: buf, contentType };
  } catch {
    // try fallback
  }

  try {
    const buf = await fs.readFile(path.join(/*turbopackIgnore: true*/ FALLBACK_UPLOAD_DIR, safeName));
    return { buffer: buf, contentType };
  } catch {
    return null;
  }
}
