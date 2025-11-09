"use client";

import { useState } from 'react';
import UploadForm, { type UploadedTrack } from '@/components/UploadForm';
import TrackList from '@/components/TrackList';

export default function PageClient({ initial }: { initial: UploadedTrack[] }) {
  const [items, setItems] = useState<UploadedTrack[]>(initial);

  const onUploaded = (t: UploadedTrack) => setItems((prev) => [t, ...prev]);

  return (
    <div>
      <UploadForm onUploaded={onUploaded} />
      <TrackList initial={items} />
    </div>
  );
}
