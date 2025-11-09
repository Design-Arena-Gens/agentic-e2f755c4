import type { UploadedTrack } from '@/components/UploadForm';
import PageClient from '@/components/PageClient';

async function getInitial(): Promise<UploadedTrack[]> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL ?? ''}/api/blob/list`, { cache: 'no-store' });
    if (!res.ok) return [];
    const data = await res.json();
    return data.items as UploadedTrack[];
  } catch {
    return [];
  }
}

export default async function Page() {
  const initial = await getInitial();

  return (
    <main className="grid gap-6">
      <PageClient initial={initial} />
    </main>
  );
}
 
