export const FOLDER_PREFIX = 'uploads/';

export function randomName(ext: string) {
  const id = Math.random().toString(36).slice(2) + Date.now().toString(36);
  return `${FOLDER_PREFIX}${id}${ext}`;
}

export function extFromContentType(contentType: string | undefined) {
  if (!contentType) return '.bin';
  if (contentType.includes('mpeg')) return '.mp3';
  if (contentType.includes('wav')) return '.wav';
  if (contentType.includes('flac')) return '.flac';
  if (contentType.includes('ogg')) return '.ogg';
  if (contentType.includes('aac')) return '.aac';
  return '.dat';
}
