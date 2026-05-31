import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { Navbar } from '@/components/marketing/navbar';
import { Footer } from '@/components/marketing/footer';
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
  title: 'APIScout — YouTube Transcripts, Signup Risk, Rendering & Site Audit APIs',
  description:
    'Extract YouTube video transcripts with AI organization, stop fraud with signup risk scoring, generate screenshots and PDFs, and audit websites — all from one platform.',
  openGraph: {
    title: 'APIScout — YouTube Transcript, Signup Risk, Rendering & Site Audit APIs',
    description: 'Extract YouTube transcripts, stop fraud, generate screenshots, and audit websites — all from a single platform.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}>
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
