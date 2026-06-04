import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'YouTube Transcript API for AI Agents — APIScout',
  description:
    'Build AI agents that can read, summarize, and reason over YouTube video content. REST API, structured JSON output, AI-organized notes, and pricing that scales with what your agent actually does.',
  alternates: { canonical: 'https://apiscout.net/youtube-transcript-api-for-ai-agents' },
};

export default function YoutubeTranscriptForAiAgentsPage() {
  return (
    <div className="prose max-w-none">
      <h1>YouTube Transcript API for AI Agents</h1>
      <p className="lead">
        Most LLM applications are blind to the world&apos;s largest video
        library. APIScout gives your agent a single, predictable way to
        read YouTube transcripts — raw text, or already organized into
        key topics, quotes, and action items.
      </p>

      <h2>What your agent gets</h2>
      <ul>
        <li>
          <strong>Structured JSON, not HTML scraping</strong> — the response
          is a <code>transcript</code> string and an <code>organized</code>{' '}
          block. No need to parse YouTube&apos;s DOM, no fragile regex, no
          browser automation.
        </li>
        <li>
          <strong>Cache-first</strong> — repeat queries for the same video
          are served from Redis. Your agent can re-poll, iterate, or
          double-check without paying twice.
        </li>
        <li>
          <strong>Predictable failure modes</strong> — every error is a
          stable code: <code>invalid_video</code> (bad URL),{' '}
          <code>transcript_unavailable</code> (no captions on the video),{' '}
          <code>upstream_unavailable</code> (YouTube blocked the request).
          Your agent can branch on these without parsing error messages.
        </li>
        <li>
          <strong>Length-bounded AI organization</strong> — set{' '}
          <code>organize: true</code> and the service sends the transcript
          to DeepSeek in chunks of 28,000 characters, capped at 200,000
          (8 chunks max). One token per chunk. Long videos don&apos;t surprise
          your bill.
        </li>
      </ul>

      <h2>Common agent patterns</h2>
      <h3>1. RAG grounding</h3>
      <p>
        When a user pastes a YouTube link, your agent fetches the
        transcript, embeds it, and answers follow-up questions against
        the video content. APIScout&apos;s cache means the second-and-later
        user asking about the same video pays nothing.
      </p>

      <h3>2. Video summarization</h3>
      <p>
        Turn a 30-minute talk into a 6-bullet summary. APIScout&apos;s{' '}
        <code>organize: true</code> option is the cheapest path — one API
        call returns the summary.
      </p>

      <h3>3. Multi-video synthesis</h3>
      <p>
        &quot;Compare what these 10 videos say about X.&quot; Each video is one
        call. The cache deduplicates, so re-running the same comparison
        is free.
      </p>

      <h2>API example</h2>
      <pre className="overflow-x-auto rounded-lg bg-zinc-900 p-4 text-sm text-zinc-200">
{`POST /v1/youtube/transcript
Authorization: Bearer sk_live_...
Content-Type: application/json

{
  "url": "https://www.youtube.com/watch?v=VIDEO_ID",
  "organize": true
}`}
      </pre>

      <pre className="overflow-x-auto rounded-lg bg-zinc-900 p-4 text-sm text-zinc-200">
{`{
  "id": "yt_abc123",
  "video_id": "VIDEO_ID",
  "title": "...",
  "transcript": "...",
  "organized": {
    "topics": ["Topic 1", "Topic 2", "Topic 3"],
    "quotes": ["Notable quote 1", "Notable quote 2"],
    "action_items": ["Step 1", "Step 2"]
  }
}`}
      </pre>

      <h2>Why not scrape YouTube directly?</h2>
      <ul>
        <li>YouTube&apos;s HTML changes weekly. Your scraper will break.</li>
        <li>
          Auto-generated captions require running speech-to-text — that&apos;s a
          large model to host.
        </li>
        <li>YouTube rate-limits by IP; your agent will hit 429s within hours.</li>
        <li>
          You can&apos;t run a headless browser in your agent runtime anyway.
        </li>
      </ul>
      <p>
        APIScout handles all of that. You call one HTTP endpoint and get
        a stable JSON response.
      </p>

      <h2>Get started</h2>
      <p>
        <Link href="/signup" className="font-medium text-zinc-900 hover:underline">
          Sign up free
        </Link>{' '}
        — 25 tokens/month included. Or read the{' '}
        <Link href="/docs/youtube-transcript" className="font-medium text-zinc-900 hover:underline">
          full API reference
        </Link>
        .
      </p>
    </div>
  );
}
