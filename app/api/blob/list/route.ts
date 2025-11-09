import { list } from '@vercel/blob';
import { NextRequest } from 'next/server';
import { FOLDER_PREFIX } from '@/lib/blob';

export const runtime = 'edge';

export async function GET(req: NextRequest) {
  const { blobs } = await list({ prefix: FOLDER_PREFIX, token: process.env.VERCEL_BLOB_READ_WRITE_TOKEN });
  const items = blobs
    .sort((a, b) => (new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime()))
    .map((b) => ({
      url: b.url,
      pathname: b.pathname,
      size: b.size,
      uploadedAt: b.uploadedAt,
    }));
  return new Response(JSON.stringify({ items }), { headers: { 'Content-Type': 'application/json' } });
}
