
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Rendering API — Screenshot & PDF Documentation",
  description: "API reference for the rendering product. Queue screenshot and PDF render jobs, poll status, and stream results. Viewport, paper size, and wait-until options.",
  alternates: { canonical: `https://apiscout.net/docs/rendering` },
};
export default function RenderingOverviewPage() {
  return (
    <div className="prose max-w-none">
      <h1>Rendering API</h1>
      <p className="lead">Capture pixel-perfect screenshots and generate PDFs from any public URL. Built on headless Chrome.</p>

      <h2>Endpoints</h2>
      <ul>
        <li><a href="/docs/rendering/screenshot"><code>POST /v1/render/screenshot</code></a> — Capture a screenshot.</li>
        <li><a href="/docs/rendering/pdf"><code>POST /v1/render/pdf</code></a> — Generate a PDF.</li>
      </ul>

      <h2>Response</h2>
      <pre className="overflow-x-auto rounded-lg bg-zinc-900 p-4 text-sm text-zinc-200">
{`{
  "job_id": "rj_abc123",
  "status": "queued",
  "artifact_url": null,
  "expires_at": null
}`}
      </pre>

      <p>Jobs are processed asynchronously. Poll the job status endpoint or configure a webhook to be notified when rendering completes.</p>
    </div>
  );
}
