import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Free YouTube Transcript Tool — Extract Transcriptions Instantly",
  description: "Paste a YouTube URL and get the full transcript with timestamps right in your browser. AI-organized with key takeaways. Free, no account needed.",
  alternates: { canonical: "https://apiscout.net/tools/youtube-transcript" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
