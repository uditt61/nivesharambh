import crypto from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/admin-auth';
import { saveUploadedImage } from '@/lib/site-settings-store';

const ALLOWED_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);
const MAX_BYTES = 8 * 1024 * 1024; // 8 MB

export async function POST(request: NextRequest) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ success: false, message: 'Unauthorized.' }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get('file');

    if (!(file instanceof File)) {
      return NextResponse.json(
        { success: false, message: 'Please attach an image file.' },
        { status: 400 }
      );
    }

    if (!ALLOWED_TYPES.has(file.type)) {
      return NextResponse.json(
        { success: false, message: 'Only JPG, PNG, and WebP images are supported.' },
        { status: 422 }
      );
    }

    if (file.size > MAX_BYTES) {
      return NextResponse.json(
        { success: false, message: 'Image must be smaller than 8 MB.' },
        { status: 422 }
      );
    }

    const inputBuffer = Buffer.from(await file.arrayBuffer());
    let outputBuffer = inputBuffer;
    let ext = file.type === 'image/png' ? 'png' : file.type === 'image/jpeg' ? 'jpg' : 'webp';
    let mimeType = file.type;

    try {
      const sharp = (await import('sharp')).default;
      outputBuffer = await sharp(inputBuffer)
        .rotate()
        .resize({ width: 1400, withoutEnlargement: true })
        .webp({ quality: 86 })
        .toBuffer();
      ext = 'webp';
      mimeType = 'image/webp';
    } catch {
      // Fallback to raw validated buffer if sharp binary is unavailable
    }

    const fileName = `${crypto.randomUUID()}.${ext}`;
    const url = await saveUploadedImage(fileName, outputBuffer, mimeType);

    return NextResponse.json({
      success: true,
      url,
      fileName,
    });
  } catch {
    return NextResponse.json(
      { success: false, message: 'Failed to process uploaded image.' },
      { status: 500 }
    );
  }
}
