import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'YouTube Transcript to Markdown — APIScout',
  description:
    'Convert any YouTube video to clean Markdown. Raw transcript or AI-organized notes with topics, quotes, and action items. REST API or one-click tool.',
  alternates: { canonical: 'https://apiscout.net/youtube-transcript-to-markdown' },
};

export default function YoutubeTranscriptToMarkdownPage() {
  return (
    <div className="prose max-w-none">
      <h1>YouTube Transcript to Markdown</h1>
      <p className="lead">
        Take any YouTube video and get a Markdown file you can paste
        into a blog post, Notion page, GitHub README, or newsletter.
        Two modes: raw transcript or AI-organized notes.
      </p>

      <h2>Mode 1: Raw transcript (1 token)</h2>
      <p>
        Returns the full caption text. Cheap, fast, language-faithful.
        Use it when you want to preserve the speaker&apos;s exact words.
      </p>
      <pre className="overflow-x-auto rounded-lg bg-zinc-900 p-4 text-sm text-zinc-200">
{`POST /v1/youtube/transcript
{ "url": "https://youtu.be/VIDEO_ID", "organize": false }`}
      </pre>

      <h2>Mode 2: AI-organized notes (1–8 tokens)</h2>
      <p>
        Returns a structured Markdown block with key topics, notable
        quotes, and action items. Use it for newsletters, study notes,
        and meeting recaps.
      </p>
      <pre className="overflow-x-auto rounded-lg bg-zinc-900 p-4 text-sm text-zinc-200">
{`POST /v1/youtube/transcript
{ "url": "https://youtu.be/VIDEO_ID", "organize": true }`}
      </pre>

      <p>Response:</p>
      <pre className="overflow-x-auto rounded-lg bg-zinc-900 p-4 text-sm text-zinc-200">
{`# Key Topics
- Topic 1
- Topic 2
- Topic 3

# Notable Quotes
> "..."
> "..."

# Action Items
- [ ] ...
- [ ] ...`}
      </pre>

      <h2>One-click (no API key)</h2>
      <p>
        Prefer a no-code experience? Use the free{' '}
        <Link href="/tools/youtube-transcript" className="font-medium text-zinc-900 hover:underline">
          YouTube Transcript Tool
        </Link>{' '}
        — paste a link, get the transcript, copy to your editor. No sign-up
        required, rate-limited to 5/day per IP.
      </p>

      <h2>For developers</h2>
      <p>
        The same endpoint powers the tool. See the{' '}
        <Link href="/docs/youtube-transcript" className="font-medium text-zinc-900 hover:underline">
          full API reference
        </Link>{' '}
        for parameters, error codes, and rate limits.
      </p>

      <h2>Get started</h2>
      <p>
        <Link href="/signup" className="font-medium text-zinc-900 hover:underline">
          Create a free account
        </Link>{' '}
        to use the API, or jump straight into the{' '}
        <Link href="/tools/youtube-transcript" className="font-medium text-zinc-900 hover:underline">
          free tool
        </Link>
        .
      </p>
    </div>
  );
}
