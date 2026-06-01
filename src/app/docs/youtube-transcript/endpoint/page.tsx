
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "YouTube Transcript Endpoint — POST /v1/youtube/transcript",
  description: "Complete reference for the YouTube transcript API endpoint. Request and response formats, rate limits, error codes, and code examples.",
  alternates: { canonical: `https://apiscout.net/docs/youtube-transcript/endpoint` },
};
export default function YouTubeTranscriptEndpointPage() {
  return (
    <div className="prose max-w-none">
      <h1>YouTube Transcript — Endpoint Reference</h1>
      <p className="lead">Complete reference for the YouTube transcript extraction endpoint.</p>

      <h2>POST /v1/youtube/transcript</h2>
      <p>Extract a transcript from a YouTube video. Requires authentication.</p>

      <h3>Request</h3>
      <pre className="overflow-x-auto rounded-lg bg-zinc-900 p-4 text-sm text-zinc-200">
{`POST /v1/youtube/transcript
Content-Type: application/json
Authorization: Bearer sk_live_...

{
  "url": "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
  "organize": true
}`}
      </pre>

      <h3>Parameters</h3>
      <table className="w-full text-sm">
        <thead>
          <tr>
            <th className="text-left">Field</th>
            <th className="text-left">Type</th>
            <th className="text-left">Default</th>
            <th className="text-left">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr><td><code>url</code></td><td>string</td><td>—</td><td>YouTube video URL (required). Supports youtube.com/watch, youtu.be, and youtube.com/embed formats.</td></tr>
          <tr><td><code>organize</code></td><td>boolean</td><td>false</td><td>When true, returns AI-organized notes with key topics, quotes, and action items in the <code>organized</code> field.</td></tr>
        </tbody>
      </table>

      <h3>Response (200)</h3>
      <pre className="overflow-x-auto rounded-lg bg-zinc-900 p-4 text-sm text-zinc-200">
{`{
  "id": "yt_abc123",
  "video_id": "dQw4w9WgXcQ",
  "title": "Rick Astley - Never Gonna Give You Up",
  "transcript": "We're no strangers to love...",
  "organized": "# Key Topics\\n- Topic one\\n\\n## Notable Quotes\\n- \\"Quote here\\"\\n\\n## Action Items\\n- Item one",
  "usage": {
    "meter": "youtube_transcripts",
    "counted": 1
  }
}`}
      </pre>

      <h3>Response fields</h3>
      <table className="w-full text-sm">
        <thead>
          <tr>
            <th className="text-left">Field</th>
            <th className="text-left">Type</th>
            <th className="text-left">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr><td><code>id</code></td><td>string</td><td>Unique job identifier (prefix: yt_)</td></tr>
          <tr><td><code>video_id</code></td><td>string</td><td>YouTube video ID extracted from the URL</td></tr>
          <tr><td><code>title</code></td><td>string | null</td><td>Video title if available</td></tr>
          <tr><td><code>transcript</code></td><td>string</td><td>Full transcript text</td></tr>
          <tr><td><code>organized</code></td><td>string | null</td><td>AI-organized notes (only when <code>organize: true</code> and AI is available)</td></tr>
          <tr><td><code>usage</code></td><td>object</td><td>Usage event confirming the transcript was counted</td></tr>
        </tbody>
      </table>

      <h2>POST /v1/youtube/transcript/public</h2>
      <p>Extract a transcript without authentication. IP rate-limited to 5 requests per day.</p>

      <h3>Request</h3>
      <pre className="overflow-x-auto rounded-lg bg-zinc-900 p-4 text-sm text-zinc-200">
{`POST /v1/youtube/transcript/public
Content-Type: application/json

{
  "url": "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
}`}
      </pre>

      <h3>Parameters</h3>
      <table className="w-full text-sm">
        <thead>
          <tr>
            <th className="text-left">Field</th>
            <th className="text-left">Type</th>
            <th className="text-left">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr><td><code>url</code></td><td>string</td><td>YouTube video URL (required)</td></tr>
        </tbody>
      </table>

      <h3>Error responses (both endpoints)</h3>
      <ul>
        <li><code>400</code> — Validation error (missing or invalid URL)</li>
        <li><code>401</code> — Missing or invalid API key (authenticated endpoint only)</li>
        <li><code>422</code> — Transcript unavailable (invalid video, no captions, private video)</li>
        <li><code>429</code> — Rate limit or quota exceeded</li>
      </ul>

      <h3>Error codes for 422</h3>
      <table className="w-full text-sm">
        <thead>
          <tr>
            <th className="text-left">Code</th>
            <th className="text-left">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr><td><code>invalid_video</code></td><td>The URL does not point to a valid YouTube video</td></tr>
          <tr><td><code>transcript_unavailable</code></td><td>The video has no captions available (not auto-generated, not manually uploaded)</td></tr>
        </tbody>
      </table>
    </div>
  );
}
