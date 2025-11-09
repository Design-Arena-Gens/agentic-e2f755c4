import { put } from '@vercel/blob';
import { NextRequest } from 'next/server';
import { extFromContentType, randomName } from '@/lib/blob';

export const runtime = 'edge';

export async function POST(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const filename = searchParams.get('filename') || '';
  const contentType = req.headers.get('content-type') || 'application/octet-stream';
  const extFromHeader = extFromContentType(contentType);
  const ext = filename.includes('.') ? ('.' + filename.split('.').pop()) : extFromHeader;
  const pathname = randomName(ext);

  const { url, pathname: storedPathname } = await put(pathname, req.body as any, {
    access: 'public',
    contentType,
    addRandomSuffix: false,
    token: process.env.VERCEL_BLOB_READ_WRITE_TOKEN,
  });

  return new Response(JSON.stringify({ url, pathname: storedPathname }), {
    headers: { 'Content-Type': 'application/json' },
  });
}
