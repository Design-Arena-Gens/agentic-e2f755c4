"use client";

import { useEffect, useRef, useState } from 'react';

export type UploadedTrack = {
  url: string;
  pathname: string;
  size?: number;
  uploadedAt?: string;
  title?: string;
};

export default function UploadForm({ onUploaded }: { onUploaded: (track: UploadedTrack) => void }) {
  const [isUploading, setIsUploading] = useState(false);
  const [sunoUrl, setSunoUrl] = useState('');
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  async function handleFileSelected(file: File) {
    setIsUploading(true);
    try {
      const mime = file.type || 'audio/mpeg';
      const res = await fetch(`/api/blob/upload?filename=${encodeURIComponent(file.name)}`, {
        method: 'POST',
        headers: { 'Content-Type': mime },
        body: file,
      });
      if (!res.ok) throw new Error('Upload failed');
      const { url, pathname } = await res.json();
      onUploaded({ url, pathname, size: file.size, uploadedAt: new Date().toISOString(), title: file.name });
      if (fileInputRef.current) fileInputRef.current.value = '';
    } catch (e) {
      console.error(e);
      alert('Upload failed. Please try again.');
    } finally {
      setIsUploading(false);
    }
  }

  async function handleFetchFromUrl() {
    if (!sunoUrl.trim()) return;
    setIsUploading(true);
    try {
      const res = await fetch('/api/blob/fetch', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: sunoUrl.trim() }),
      });
      if (!res.ok) throw new Error('Fetch failed');
      const { url, pathname, size } = await res.json();
      onUploaded({ url, pathname, size, uploadedAt: new Date().toISOString(), title: new URL(sunoUrl).pathname.split('/').pop() || 'Suno Track' });
      setSunoUrl('');
    } catch (e) {
      console.error(e);
      alert('Could not fetch the audio from the provided URL.');
    } finally {
      setIsUploading(false);
    }
  }

  return (
    <div className="card p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Suno Music Uploader</h1>
          <p className="text-sm text-white/60">Upload files or paste a Suno download URL</p>
        </div>
        <span className="badge">Max ~15MB per file</span>
      </div>

      <div className="mt-6 grid gap-4">
        <div className="grid gap-3">
          <label className="text-sm text-white/70">Upload audio file</label>
          <input
            ref={fileInputRef}
            type="file"
            accept="audio/*"
            className="input"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) handleFileSelected(file);
            }}
            disabled={isUploading}
          />
        </div>

        <div className="grid gap-3">
          <label className="text-sm text-white/70">Or paste Suno download URL</label>
          <div className="flex gap-2">
            <input
              className="input"
              placeholder="https://cdn1.suno.ai/your-track.mp3"
              value={sunoUrl}
              onChange={(e) => setSunoUrl(e.target.value)}
              disabled={isUploading}
            />
            <button className="button" onClick={handleFetchFromUrl} disabled={isUploading || !sunoUrl}>
              {isUploading ? 'Uploading?' : 'Import'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
