import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Free YouTube Transcript Extractor — APIScout',
  description:
    'Extract the transcript of any YouTube video for free, no sign-up required. Paste a link, get the text. IP-rate-limited to 5/day. By APIScout, the developer API platform.',
  alternates: { canonical: 'https://apiscout.net/free-youtube-transcript-extractor' },
};

export default function FreeYoutubeTranscriptExtractorPage() {
  return (
    <div className="prose max-w-none">
      <h1>Free YouTube Transcript Extractor</h1>
      <p className="lead">
        Paste a YouTube link. Get the transcript. No sign-up, no credit
        card, no browser extension. Powered by the same APIScout API
        our paying customers use.
      </p>

      <h2>Use the free tool</h2>
      <p>
        The{' '}
        <Link href="/tools/youtube-transcript" className="font-medium text-zinc-900 hover:underline">
          YouTube Transcript Tool
        </Link>{' '}
        is the no-code version of our paid API. Drop a URL, click
        Extract, copy the text. It works on:
      </p>
      <ul>
        <li>Videos with manually uploaded captions</li>
        <li>Videos with YouTube auto-generated captions</li>
        <li>All languages YouTube provides captions for</li>
      </ul>

      <h2>Limits</h2>
      <ul>
        <li>5 transcript extractions per IP per day (anonymous rate limit)</li>
        <li>Raw transcript only — no AI organization on the free path</li>
        <li>30-day transcript cache: repeat calls are served instantly</li>
      </ul>

      <h2>Why not another free extractor?</h2>
      <p>
        Most &quot;free&quot; YouTube transcript tools on the web either:
      </p>
      <ul>
        <li>
          Show you a wall of ads and require an email before showing the
          transcript
        </li>
        <li>
          Run a headless browser on your behalf (slow, breaks often, no
          reliability guarantee)
        </li>
        <li>Limit the output to the first 200 words</li>
        <li>
          Inject tracking scripts and follow you across the web
        </li>
      </ul>
      <p>
        We don&apos;t. The free tool is the same code path as the paid API,
        just rate-limited and ad-free. APIScout makes money when{' '}
        <Link href="/youtube-transcript-api" className="font-medium text-zinc-900 hover:underline">
          developers
        </Link>{' '}
        integrate the API into their products — not by selling your
        attention.
      </p>

      <h2>Need more than 5/day?</h2>
      <p>
        <Link href="/signup" className="font-medium text-zinc-900 hover:underline">
          Create a free account
        </Link>{' '}
        — the free tier is 25 tokens/month (one token per transcript).
        The Pro tier starts at $39/month for 8,000 tokens and includes
        AI organization. See the{' '}
        <Link href="/pricing" className="font-medium text-zinc-900 hover:underline">
          pricing page
        </Link>{' '}
        for the full breakdown.
      </p>
    </div>
  );
}
