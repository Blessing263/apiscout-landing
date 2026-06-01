
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Site Audit API — Documentation & Endpoint Reference",
  description: "API reference for the site audit product. Check a URL's technology stack, SEO metadata, robots.txt, and structured data in one request.",
  alternates: { canonical: `https://apiscout.net/docs/site-audit` },
};
export default function SiteAuditOverviewPage() {
  return (
    <div className="prose max-w-none">
      <h1>Site Audit API</h1>
      <p className="lead">Audit any website for technology stack, SEO health, and structured data. Processed synchronously for instant results.</p>

      <h2>Request example</h2>
      <pre className="overflow-x-auto rounded-lg bg-zinc-900 p-4 text-sm text-zinc-200">
{`POST /v1/site-audit/check
Content-Type: application/json
Authorization: Bearer sk_live_...

{
  "url": "https://example.com",
  "checks": ["seo", "technology", "structured-data"]
}`}
      </pre>

      <h2>URL restrictions</h2>
      <p>Only public HTTP/HTTPS URLs are allowed. URLs resolving to private IP ranges (10.x, 192.168.x, 127.x, etc.) are blocked. The service includes SSRF protection that validates DNS resolution before making requests.</p>
    </div>
  );
}
