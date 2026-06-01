
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Error Handling — HTTP Status Codes & Error Payloads",
  description: "HTTP status codes and error response formats used by the APIScout API. Structured error bodies with codes, messages, and request IDs.",
  alternates: { canonical: `https://apiscout.net/docs/getting-started/errors` },
};
export default function ErrorHandlingPage() {
  return (
    <div className="prose max-w-none">
      <h1>Error Handling</h1>
      <p className="lead">All errors return a consistent JSON envelope. Here is how to handle them gracefully.</p>

      <h2>Error envelope</h2>
      <pre className="overflow-x-auto rounded-lg bg-zinc-900 p-4 text-sm text-zinc-200">
{`{
  "error": {
    "code": "quota_exceeded",
    "message": "Monthly signup risk check quota exceeded.",
    "request_id": "req_abc123"
  }
}`}
      </pre>

      <h2>Retryable vs non-retryable</h2>
      <ul>
        <li><strong>Retryable:</strong> <code>service_unavailable</code> (503), <code>internal_error</code> (500) — retry with exponential backoff, max 3 attempts.</li>
        <li><strong>Non-retryable:</strong> <code>unauthorized</code> (401), <code>validation_error</code> (400), <code>quota_exceeded</code> (429), <code>blocked_url</code> (422) — fix the request before retrying.</li>
      </ul>

      <h2>TypeScript example</h2>
      <pre className="overflow-x-auto rounded-lg bg-zinc-900 p-4 text-sm text-zinc-200">
{`import { ApiClientError } from '@three-api/shared';

async function safeRequest() {
  try {
    const result = await checkSignupRisk({ email: 'user@example.com' }, apiKey);
    return result;
  } catch (err) {
    if (err instanceof ApiClientError) {
      if (err.code === 'quota_exceeded') {
        console.warn('Quota exceeded, consider upgrading plan');
      }
      if (err.status >= 500) {
        // Retry with backoff
      }
    }
    throw err;
  }
}`}
      </pre>
    </div>
  );
}
