
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Site Audit Endpoint — POST /v1/site-audit/check",
  description: "Complete reference for the site audit API endpoint. Checks: technology detection, SEO extraction, structured data parsing, robots.txt analysis.",
  alternates: { canonical: `https://apiscout.net/docs/site-audit/endpoint` },
};
export default function SiteAuditEndpointPage() {
  return (
    <div className="prose max-w-none">
      <h1>Site Audit — Endpoint Reference</h1>
      <p className="lead">Complete reference for the site audit check endpoint.</p>

      <h2>POST /v1/site-audit/check</h2>
      <p>Audit a public website for technology stack, SEO health, and structured data.</p>

      <h3>Request</h3>
      <pre className="overflow-x-auto rounded-lg bg-zinc-900 p-4 text-sm text-zinc-200">
{`POST /v1/site-audit/check
Content-Type: application/json
Authorization: Bearer sk_live_...

{
  "url": "https://example.com",
  "checks": ["tech", "seo", "structured_data", "robots", "sitemap"]
}`}
      </pre>

      <h3>Parameters</h3>
      <table className="w-full text-sm">
        <thead>
          <tr>
            <th className="text-left">Field</th>
            <th className="text-left">Type</th>
            <th className="text-left">Required</th>
            <th className="text-left">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr><td><code>url</code></td><td>string</td><td>Yes</td><td>Public URL to audit</td></tr>
          <tr><td><code>checks</code></td><td>string[]</td><td>No</td><td>Specific checks to run. Omit for all checks.</td></tr>
        </tbody>
      </table>

      <h3>Available checks</h3>
      <table className="w-full text-sm">
        <thead>
          <tr>
            <th className="text-left">Check</th>
            <th className="text-left">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr><td><code>tech</code></td><td>Detect frameworks, libraries, CDNs, and analytics</td></tr>
          <tr><td><code>seo</code></td><td>Check title, meta description, headings, and Open Graph tags</td></tr>
          <tr><td><code>structured_data</code></td><td>Extract JSON-LD, Microdata, and RDFa</td></tr>
          <tr><td><code>robots</code></td><td>Fetch and parse robots.txt</td></tr>
          <tr><td><code>sitemap</code></td><td>Discover and validate XML sitemaps</td></tr>
        </tbody>
      </table>

      <h3>Response (200)</h3>
      <pre className="overflow-x-auto rounded-lg bg-zinc-900 p-4 text-sm text-zinc-200">
{`{
  "id": "sa_abc123",
  "status": "completed",
  "result": {
    "url": "https://example.com",
    "tech": {
      "frameworks": ["Next.js", "React"],
      "cdn": "Vercel",
      "analytics": ["Google Analytics 4"]
    },
    "seo": {
      "title": { "content": "Example Domain", "length": 14, "ok": true },
      "meta_description": { "content": null, "length": 0, "ok": false },
      "h1_count": 1,
      "og_tags": { "og:title": "Example Domain" }
    },
    "structured_data": {
      "jsonld": [],
      "microdata": [],
      "rdfa": []
    },
    "robots": {
      "found": true,
      "rules": [{ "user_agent": "*", "disallow": [] }]
    },
    "sitemap": {
      "found": true,
      "urls": ["https://example.com/sitemap.xml"]
    }
  }
}`}
      </pre>

      <h3>Error responses</h3>
      <ul>
        <li><code>400</code> — Validation error (invalid URL, etc.)</li>
        <li><code>401</code> — Missing or invalid API key</li>
        <li><code>422</code> — Blocked URL or site unreachable</li>
        <li><code>429</code> — Quota exceeded</li>
      </ul>
    </div>
  );
}
