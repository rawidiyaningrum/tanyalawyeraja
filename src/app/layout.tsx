import type { Metadata } from 'next';
import '@fontsource-variable/source-serif-4';
import '@fontsource-variable/inter';
import './globals.css';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { FIRM } from '@/lib/constants';

export const metadata: Metadata = {
  metadataBase: new URL('https://kusumanusantara.id'),
  title: {
    default: `${FIRM.legalName} — Kantor Hukum Jakarta Selatan`,
    template: `%s — ${FIRM.legalName}`,
  },
  description:
    'Kusuma Nusantara Law Office adalah kantor hukum di Jakarta Selatan yang mendampingi perusahaan dan perseorangan dalam korporasi, sengketa, ketenagakerjaan, keluarga, properti, dan data.',
  keywords: [
    'kantor hukum Jakarta Selatan',
    'law office Jakarta',
    'advokat Jakarta Selatan',
    'konsultasi hukum',
    'advokat AI',
    'Kusuma Nusantara',
  ],
  openGraph: {
    title: `${FIRM.legalName} — Jakarta Selatan`,
    description:
      'Penasihat hukum yang berdiri di sisi Anda. Konsultasi awal dengan Advokat AI, lanjutkan dengan advokat berizin.',
    type: 'website',
    locale: 'id_ID',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className="min-h-screen bg-sand-50 antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:bg-legal-900 focus:px-4 focus:py-2 focus:text-sm focus:text-white"
        >
          Lewati ke konten utama
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
