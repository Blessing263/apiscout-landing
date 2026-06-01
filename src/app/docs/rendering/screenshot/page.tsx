
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Screenshot Rendering — POST /v1/render/screenshot",
  description: "API reference for the screenshot render endpoint. Full-page or viewport captures in PNG or JPEG with custom device scale factors.",
  alternates: { canonical: `https://apiscout.net/docs/rendering/screenshot` },
};
export default function ScreenshotEndpointPage() {
  return (
    <div className="prose max-w-none">
      <h1>Rendering — Screenshot Endpoint</h1>
      <p className="lead">Capture pixel-perfect screenshots of any public URL.</p>

      <h2>POST /v1/render/screenshot</h2>
      <p>Queue a screenshot render job. The job is processed asynchronously and the result is available at the artifact URL once complete.</p>

      <h3>Request</h3>
      <pre className="overflow-x-auto rounded-lg bg-zinc-900 p-4 text-sm text-zinc-200">
{`POST /v1/render/screenshot
Content-Type: application/json
Authorization: Bearer sk_live_...

{
  "url": "https://example.com",
  "viewport": {
    "width": 1440,
    "height": 900,
    "device_scale_factor": 1
  },
  "full_page": true,
  "format": "png",
  "wait_until": "load",
  "timeout_ms": 30000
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
          <tr><td><code>url</code></td><td>string</td><td>—</td><td>Public URL to capture (required)</td></tr>
          <tr><td><code>viewport.width</code></td><td>number</td><td>1440</td><td>Viewport width (320–3840)</td></tr>
          <tr><td><code>viewport.height</code></td><td>number</td><td>900</td><td>Viewport height (240–2160)</td></tr>
          <tr><td><code>viewport.device_scale_factor</code></td><td>number</td><td>1</td><td>Device pixel ratio (1–3)</td></tr>
          <tr><td><code>full_page</code></td><td>boolean</td><td>false</td><td>Capture the full scrollable page</td></tr>
          <tr><td><code>format</code></td><td>string</td><td>png</td><td>Output format: <code>png</code> or <code>jpeg</code></td></tr>
          <tr><td><code>wait_until</code></td><td>string</td><td>load</td><td>When to capture: <code>load</code>, <code>domcontentloaded</code>, or <code>networkidle</code></td></tr>
          <tr><td><code>timeout_ms</code></td><td>number</td><td>30000</td><td>Max wait time in ms (1000–30000)</td></tr>
        </tbody>
      </table>

      <h3>Response (202)</h3>
      <pre className="overflow-x-auto rounded-lg bg-zinc-900 p-4 text-sm text-zinc-200">
{`{
  "job_id": "rj_abc123",
  "status": "queued",
  "artifact_url": null,
  "expires_at": null
}`}
      </pre>
      <p>
        The job is queued. Poll <code>GET /v1/render/jobs/:job_id</code> to check status.
        Once <code>status</code> is <code>completed</code>, the <code>artifact_url</code> contains
        the downloadable screenshot.
      </p>

      <h3>Job statuses</h3>
      <ul>
        <li><code>queued</code> — Job is waiting for a worker</li>
        <li><code>pending</code> — Worker is processing</li>
        <li><code>completed</code> — Screenshot is ready at artifact_url</li>
        <li><code>failed</code> — Rendering failed (timeout, unreachable, etc.)</li>
        <li><code>rejected</code> — Job was rejected (invalid URL, quota exceeded)</li>
      </ul>

      <h3>Error responses</h3>
      <ul>
        <li><code>400</code> — Validation error</li>
        <li><code>401</code> — Missing or invalid API key</li>
        <li><code>422</code> — Blocked or internal URL</li>
        <li><code>429</code> — Quota exceeded</li>
        <li><code>503</code> — Rendering not available</li>
      </ul>
    </div>
  );
}
