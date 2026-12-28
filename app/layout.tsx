import type { Metadata } from 'next';
import './globals.css';
import { SITE_CONFIG } from '@/lib/config';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { getSyncMeta } from '@/lib/data';

export const metadata: Metadata = {
  title: {
    default: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  openGraph: {
    title: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
    description: SITE_CONFIG.description,
    type: 'website',
    url: SITE_CONFIG.url,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const meta = getSyncMeta();
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer lastSyncedAt={meta.lastSyncedAt} />
      </body>
    </html>
  );
}
