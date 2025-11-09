"use client";

import { useEffect, useMemo, useState } from 'react';
import type { UploadedTrack } from './UploadForm';

function formatBytes(bytes?: number) {
  if (!bytes && bytes !== 0) return '';
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(1024));
  return `${(bytes / Math.pow(1024, i)).toFixed(1)} ${sizes[i]}`;
}

export default function TrackList({ initial }: { initial: UploadedTrack[] }) {
  const [tracks, setTracks] = useState<UploadedTrack[]>(initial);
  const [loading, setLoading] = useState(false);

  async function refresh() {
    setLoading(true);
    try {
      const res = await fetch('/api/blob/list');
      const data = await res.json();
      setTracks(data.items as UploadedTrack[]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const id = setInterval(refresh, 20000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="card p-6 mt-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Your uploads</h2>
        <button className="button" onClick={refresh} disabled={loading}>
          {loading ? 'Refreshing?' : 'Refresh'}
        </button>
      </div>

      {tracks.length === 0 ? (
        <p className="mt-6 text-white/60">No tracks yet. Upload a file or import a URL.</p>
      ) : (
        <ul className="mt-4 grid gap-4">
          {tracks.map((t) => (
            <li key={t.pathname} className="rounded-xl border border-white/10 bg-white/5 p-4">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <div className="truncate font-medium">{t.title || t.pathname.split('/').pop()}</div>
                  <div className="text-xs text-white/60 flex gap-3">
                    <span>{formatBytes(t.size)}</span>
                    {t.uploadedAt && <span>{new Date(t.uploadedAt).toLocaleString()}</span>}
                  </div>
                </div>
                <audio controls preload="none" src={t.url} className="w-full sm:w-80" />
              </div>
              <div className="mt-2 text-xs text-white/60 break-all">{t.url}</div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
