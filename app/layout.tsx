import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Suno Music Uploader',
  description: 'Upload and manage your Suno AI tracks',
  icons: [{ rel: 'icon', url: '/favicon.ico' }],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="container py-10">
          {children}
        </div>
      </body>
    </html>
  );
}
