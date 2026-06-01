
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Rate Limits — How Request Throttling Works",
  description: "Rate-limit policies by API product and plan. Header fields (X-RateLimit-*), retry-after semantics, and how to handle 429 responses.",
  alternates: { canonical: `https://apiscout.net/docs/getting-started/rate-limits` },
};
export default function RateLimitsPage() {
  return (
    <div className="prose max-w-none">
      <h1>Rate Limits</h1>
      <p className="lead">Rate limits protect the platform and ensure fair usage for all customers.</p>

      <h2>Rate limit headers</h2>
      <p>Every response includes rate limit information in headers:</p>
      <pre className="overflow-x-auto rounded-lg bg-zinc-900 p-4 text-sm text-zinc-200">
{`X-RateLimit-Scope: product_api_key
X-RateLimit-Limit: 1000
X-RateLimit-Remaining: 997
X-RateLimit-Reset: 2026-05-25T12:00:30Z`}
      </pre>

      <h2>Default limits</h2>
      <table>
        <thead><tr><th>Scope</th><th>Limit</th><th>Window</th></tr></thead>
        <tbody>
          <tr><td>Auth (per IP)</td><td>300 requests</td><td>60 seconds</td></tr>
          <tr><td>API Key (per key)</td><td>1,000 requests</td><td>60 seconds</td></tr>
          <tr><td>Organization</td><td>2,000 requests</td><td>60 seconds</td></tr>
          <tr><td>Signup Risk endpoint</td><td>300 requests</td><td>60 seconds</td></tr>
          <tr><td>Render endpoint</td><td>60 requests</td><td>60 seconds</td></tr>
          <tr><td>Site Audit endpoint</td><td>120 requests</td><td>60 seconds</td></tr>
        </tbody>
      </table>

      <h2>Handling rate limits</h2>
      <p>When you exceed a rate limit, the API returns HTTP 429. Check the <code>X-RateLimit-Reset</code> header and wait until that time before retrying. For high-throughput use cases, contact sales about custom rate limits on the Scale plan.</p>
    </div>
  );
}
