import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { Navbar } from '@/components/marketing/navbar';
import { Footer } from '@/components/marketing/footer';
import { JsonLd } from '@/components/marketing/json-ld';
import { CookieConsent } from '@/components/analytics/cookie-consent';
import { GoogleTag } from '@/components/analytics/google-tag';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://apiscout.net'),
  title: {
    default: 'APIScout — YouTube Transcripts, Signup Risk, Rendering & Site Audit APIs',
    template: '%s | APIScout',
  },
  description:
    'Extract YouTube video transcripts with AI organization, stop fraud with signup risk scoring, generate screenshots and PDFs, and audit websites — all from one platform.',
  openGraph: {
    title: 'APIScout — YouTube Transcript, Signup Risk, Rendering & Site Audit APIs',
    description: 'Extract YouTube transcripts, stop fraud, generate screenshots, and audit websites — all from a single platform.',
    url: 'https://apiscout.net',
    siteName: 'APIScout',
    locale: 'en_GB',
    type: 'website',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'APIScout — developer APIs for YouTube transcripts, signup risk, rendering, and site audits' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'APIScout — YouTube Transcripts, Signup Risk, Rendering & Site Audit APIs',
    description: 'Extract YouTube transcripts, stop fraud, generate screenshots, and audit websites — all from a single platform.',
    images: ['/og-image.png'],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: 'https://apiscout.net' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}>
        <Navbar />
        <JsonLd />
        <GoogleTag />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <CookieConsent />
      </body>
    </html>
  );
}
