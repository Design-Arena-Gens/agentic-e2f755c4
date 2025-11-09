import { put } from '@vercel/blob';
import { NextRequest } from 'next/server';
import { extFromContentType, randomName } from '@/lib/blob';

export const runtime = 'edge';

export async function POST(req: NextRequest) {
  const { url } = await req.json();
  if (!url || typeof url !== 'string') return new Response('Bad Request', { status: 400 });

  const response = await fetch(url);
  if (!response.ok) return new Response('Failed to fetch source', { status: 400 });

  const contentType = response.headers.get('content-type') || 'application/octet-stream';
  const ext = extFromContentType(contentType);
  const pathname = randomName(ext);

  // Stream into Blob storage
  const arrayBuffer = await response.arrayBuffer();
  const { url: storedUrl, pathname: storedPathname } = await put(pathname, new Blob([arrayBuffer]), {
    access: 'public',
    contentType,
    addRandomSuffix: false,
    token: process.env.VERCEL_BLOB_READ_WRITE_TOKEN,
  });

  return new Response(JSON.stringify({ url: storedUrl, pathname: storedPathname, size: arrayBuffer.byteLength }), {
    headers: { 'Content-Type': 'application/json' },
  });
}
