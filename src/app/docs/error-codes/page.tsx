
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Error Codes Reference — All API Error Codes",
  description: "Complete list of all error codes returned by the APIScout API with descriptions and common resolutions.",
  alternates: { canonical: `https://apiscout.net/docs/error-codes` },
};
export default function ErrorCodesPage() {
  return (
    <div className="prose max-w-none">
      <h1>Error Code Reference</h1>
      <p className="lead">All API errors follow a standard JSON envelope. Use these codes to handle errors programmatically.</p>

      <h2>Error format</h2>
      <pre className="overflow-x-auto rounded-lg bg-zinc-900 p-4 text-sm text-zinc-200">
{`{
  "error": {
    "code": "quota_exceeded",
    "message": "Monthly signup risk check quota exceeded.",
    "request_id": "req_abc123..."
  }
}`}
      </pre>

      <h2>Error codes</h2>
      <table>
        <thead><tr><th>Code</th><th>HTTP Status</th><th>Meaning</th></tr></thead>
        <tbody>
          <tr><td><code>unauthorized</code></td><td>401</td><td>Missing, invalid, or expired API key.</td></tr>
          <tr><td><code>forbidden</code></td><td>403</td><td>Authenticated but lacking permission for this resource.</td></tr>
          <tr><td><code>not_found</code></td><td>404</td><td>The requested resource does not exist.</td></tr>
          <tr><td><code>validation_error</code></td><td>400</td><td>Request body, query, or params failed validation.</td></tr>
          <tr><td><code>blocked_url</code></td><td>422</td><td>The URL resolves to a private or blocked IP range.</td></tr>
          <tr><td><code>webhook_error</code></td><td>400</td><td>Stripe webhook verification or processing failed.</td></tr>
          <tr><td><code>configuration_error</code></td><td>422</td><td>The requested plan or feature is not configured.</td></tr>
          <tr><td><code>quota_exceeded</code></td><td>429</td><td>Monthly quota exceeded. Upgrade your plan for more capacity.</td></tr>
          <tr><td><code>billing_past_due</code></td><td>429</td><td>Payment is past due. Update your payment method to restore access.</td></tr>
          <tr><td><code>service_unavailable</code></td><td>503</td><td>A dependency is temporarily unavailable. Retry with exponential backoff.</td></tr>
          <tr><td><code>internal_error</code></td><td>500</td><td>An unexpected server error occurred. The <code>request_id</code> can be used when contacting support.</td></tr>
        </tbody>
      </table>

      <h2>Handling errors</h2>
      <p>Always check the HTTP status code and the <code>error.code</code> field. For 429 errors, implement exponential backoff. For 5xx errors, retry up to 3 times with a 1-second initial delay.</p>
    </div>
  );
}
