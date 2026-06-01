import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "YouTube Transcripts — Extract & AI-Organize Any Video",
  description: "Paste any YouTube link, get the full transcript with timestamps. AI-organized notes included. No sign-up, no API key — 5 free per day.",
  alternates: { canonical: "https://apiscout.net/products/youtube" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
