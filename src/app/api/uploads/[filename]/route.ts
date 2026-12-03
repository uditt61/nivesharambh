import { NextRequest, NextResponse } from 'next/server';
import { readUploadedImage } from '@/lib/site-settings-store';

const SAFE_NAME_RE = /^[a-f0-9-]+\.(webp|png|jpe?g)$/i;

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ filename: string }> }
) {
  const { filename } = await context.params;
  if (!SAFE_NAME_RE.test(filename)) {
    return new NextResponse('Not found', { status: 404 });
  }

  const file = await readUploadedImage(filename);
  if (!file) {
    return new NextResponse('Not found', { status: 404 });
  }

  return new NextResponse(new Uint8Array(file.buffer), {
    status: 200,
    headers: {
      'Content-Type': file.contentType,
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
}
