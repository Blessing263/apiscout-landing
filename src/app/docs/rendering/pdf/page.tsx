
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "PDF Rendering — POST /v1/render/pdf",
  description: "API reference for the PDF render endpoint. Print-ready PDFs with configurable paper size, margins, and background printing.",
  alternates: { canonical: `https://apiscout.net/docs/rendering/pdf` },
};
export default function PdfEndpointPage() {
  return (
    <div className="prose max-w-none">
      <h1>Rendering — PDF Endpoint</h1>
      <p className="lead">Generate print-ready PDFs from any public URL.</p>

      <h2>POST /v1/render/pdf</h2>
      <p>Queue a PDF render job. Like screenshots, PDF rendering is asynchronous.</p>

      <h3>Request</h3>
      <pre className="overflow-x-auto rounded-lg bg-zinc-900 p-4 text-sm text-zinc-200">
{`POST /v1/render/pdf
Content-Type: application/json
Authorization: Bearer sk_live_...

{
  "url": "https://example.com",
  "paper": "A4",
  "print_background": true,
  "margin": {
    "top": "16mm",
    "right": "12mm",
    "bottom": "16mm",
    "left": "12mm"
  },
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
          <tr><td><code>url</code></td><td>string</td><td>—</td><td>Public URL to convert (required)</td></tr>
          <tr><td><code>paper</code></td><td>string</td><td>A4</td><td>Paper size: <code>A4</code>, <code>Letter</code>, or <code>Legal</code></td></tr>
          <tr><td><code>print_background</code></td><td>boolean</td><td>true</td><td>Include CSS background graphics</td></tr>
          <tr><td><code>margin.top</code></td><td>string</td><td>16mm</td><td>Top margin (max 16 characters)</td></tr>
          <tr><td><code>margin.right</code></td><td>string</td><td>12mm</td><td>Right margin (max 16 characters)</td></tr>
          <tr><td><code>margin.bottom</code></td><td>string</td><td>16mm</td><td>Bottom margin (max 16 characters)</td></tr>
          <tr><td><code>margin.left</code></td><td>string</td><td>12mm</td><td>Left margin (max 16 characters)</td></tr>
          <tr><td><code>wait_until</code></td><td>string</td><td>load</td><td>When to capture: <code>load</code>, <code>domcontentloaded</code>, or <code>networkidle</code></td></tr>
          <tr><td><code>timeout_ms</code></td><td>number</td><td>30000</td><td>Max wait time in ms (1000–30000)</td></tr>
        </tbody>
      </table>

      <h3>Response (202)</h3>
      <pre className="overflow-x-auto rounded-lg bg-zinc-900 p-4 text-sm text-zinc-200">
{`{
  "job_id": "rj_def456",
  "status": "queued",
  "artifact_url": null,
  "expires_at": null
}`}
      </pre>

      <h3>Job statuses</h3>
      <ul>
        <li><code>queued</code> — Job is waiting for a worker</li>
        <li><code>pending</code> — Worker is processing</li>
        <li><code>completed</code> — PDF is ready at artifact_url</li>
        <li><code>failed</code> — Rendering failed (timeout, unreachable, etc.)</li>
        <li><code>rejected</code> — Job was rejected</li>
      </ul>
    </div>
  );
}
