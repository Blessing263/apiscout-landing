import Link from 'next/link';

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "YouTube Transcript API — Extract & AI-Organize Video Transcripts",
  description: "API reference for the YouTube transcript product. Extract raw transcripts and AI-organize them with DeepSeek. No authentication required for the public endpoint.",
  alternates: { canonical: `https://apiscout.net/docs/youtube-transcript` },
};

export default function YouTubeTranscriptDocsPage() {
  return (
    <div className="prose max-w-none">
      <h1>YouTube Transcript API</h1>
      <p className="lead">
        Extract transcripts from any YouTube video — raw text or AI-organized notes with key topics, quotes, and action items.
      </p>

      <h2>Overview</h2>
      <p>
        The YouTube Transcript API extracts captions from YouTube videos. It supports both
        manually uploaded captions and auto-generated captions. The optional AI organization
        feature transforms the raw transcript into structured notes.
      </p>

      <h2>Quickstart</h2>
      <pre className="overflow-x-auto rounded-lg bg-zinc-900 p-4 text-sm text-zinc-200">
{`curl -X POST https://api.apiscout.net/v1/youtube/transcript \\
  -H "Authorization: Bearer sk_live_..." \\
  -H "Content-Type: application/json" \\
  -d '{"url": "https://www.youtube.com/watch?v=dQw4w9WgXcQ", "organize": true}'`}
      </pre>

      <h2>Features</h2>
      <ul>
        <li><strong>Raw transcript extraction</strong> — Get the full text of any YouTube video with available captions.</li>
        <li><strong>AI-organized notes</strong> — Enable <code>organize: true</code> to get key topics, notable quotes, and action items extracted from the transcript.</li>
        <li><strong>Auto-generated captions support</strong> — Works with both manually uploaded and YouTube auto-generated captions.</li>
        <li><strong>No API key needed</strong> — Use the <code>/public</code> endpoint for anonymous access (5/day IP rate limit).</li>
        <li><strong>Multi-language</strong> — Supports transcripts in all languages YouTube provides captions for.</li>
      </ul>

      <h2>Endpoints</h2>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-zinc-200 p-6">
          <h3 className="mt-0">Authenticated</h3>
          <code className="text-sm">POST /v1/youtube/transcript</code>
          <p className="mt-2 text-sm text-zinc-600">
            Requires an API key. Counts toward monthly transcript quota. Supports AI organization.
          </p>
          <Link href="/docs/youtube-transcript/endpoint" className="text-sm font-medium text-zinc-900 hover:underline">
            View reference &rarr;
          </Link>
        </div>
        <div className="rounded-xl border border-red-100 bg-red-50/50 p-6">
          <h3 className="mt-0">Public (No API Key)</h3>
          <code className="text-sm">POST /v1/youtube/transcript/public</code>
          <p className="mt-2 text-sm text-zinc-600">
            No authentication required. Rate limited to 5 requests per IP per day. Raw transcript only.
          </p>
        </div>
      </div>

      <h2>Consumer tool</h2>
      <p>
        Prefer a no-code experience? Use the free{' '}
        <Link href="/tools/youtube-transcript" className="font-medium text-zinc-900 hover:underline">
          YouTube Transcript Tool
        </Link>{' '}
        — paste a link and get the transcript instantly, no sign-up required.
      </p>
    </div>
  );
}
