import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Website Audit API — Tech Stack, SEO & Structured Data — APIScout',
  description:
    'Audit any public URL with one REST call: detect 20+ technologies, extract SEO metadata and OG/Twitter cards, parse JSON-LD structured data, and discover robots.txt and sitemaps. Upgrade to a full report with Core Web Vitals, accessibility, and security scoring.',
  alternates: { canonical: 'https://apiscout.net/website-audit-api' },
  openGraph: {
    title: 'Website Audit API — APIScout',
    description:
      'Audit any URL: 20+ technologies, SEO metadata, structured data, robots/sitemaps — plus an optional full report.',
    url: 'https://apiscout.net/website-audit-api',
    type: 'website',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'SoftwareApplication',
      name: 'APIScout Website Audit API',
      applicationCategory: 'DeveloperApplication',
      operatingSystem: 'Any',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      url: 'https://apiscout.net/website-audit-api',
      description:
        'REST API that audits any public URL on real Chromium: detects 20+ technologies, extracts SEO metadata and OG/Twitter cards, parses JSON-LD structured data, and discovers robots.txt and sitemaps.',
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'What does the website audit detect?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Technology stack (20+ frameworks, CMS, analytics, CDNs, servers), SEO metadata and issues, robots.txt and sitemap URLs, and JSON-LD structured data.',
          },
        },
        {
          '@type': 'Question',
          name: 'How is it different from the full site-audit report?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'The quick audit costs 1 token and returns tech/SEO/structured-data signals. The full report costs 10 tokens and adds Core Web Vitals, accessibility, security, and a page-resource breakdown as a downloadable HTML report.',
          },
        },
      ],
    },
  ],
};

export default function WebsiteAuditApiSeoPage() {
  return (
    <div className="prose max-w-none">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <h1>Website Audit API</h1>
      <p className="lead">
        Inspect any public website with one REST call — its technology stack, SEO
        health, and structured data. Built on real Chromium, so JavaScript-rendered
        sites are audited as a browser actually sees them.
      </p>

      <h2>What the audit returns</h2>
      <ul>
        <li>
          <strong>Technology detection</strong> — identifies 20+ frameworks, CMS
          platforms, analytics tools, CDNs, and web servers with confidence
          scores.
        </li>
        <li>
          <strong>SEO metadata &amp; issues</strong> — title, description, canonical,
          H1 count, and OG/Twitter cards, with warnings for missing or
          suboptimal tags.
        </li>
        <li>
          <strong>robots.txt &amp; sitemap discovery</strong> — finds crawl
          directives and XML sitemap URLs.
        </li>
        <li>
          <strong>JSON-LD structured data</strong> — extracts and parses
          structured-data blocks for rich-result eligibility.
        </li>
      </ul>

      <h2>Quickstart</h2>
      <pre className="overflow-x-auto rounded-lg bg-zinc-900 p-4 text-sm text-zinc-200">
{`curl -X POST https://api.apiscout.net/v1/site-audit/check \\
  -H "Authorization: Bearer sk_live_replace_me" \\
  -H "Content-Type: application/json" \\
  -d '{
    "url": "https://example.com",
    "checks": ["technology", "seo", "robots", "structured_data"]
  }'`}
      </pre>

      <p>Response (abridged):</p>
      <pre className="overflow-x-auto rounded-lg bg-zinc-900 p-4 text-sm text-zinc-200">
{`{
  "url": "https://example.com",
  "technologies": [
    { "name": "Next.js", "category": "framework", "confidence": 0.92 }
  ],
  "seo": {
    "title": "Example",
    "meta_description": "Example website.",
    "canonical_url": "https://www.example.com/",
    "h1_count": 1
  },
  "robots": {
    "robots_txt_found": true,
    "sitemap_urls": ["https://www.example.com/sitemap.xml"]
  }
}`}
      </pre>

      <h2>Need the full picture?</h2>
      <p>
        The quick audit costs <strong>1 token</strong>. For a client-ready
        deliverable, the{' '}
        <strong>full site-audit report</strong> (<strong>10 tokens</strong>) adds{' '}
        <Link href="/core-web-vitals-api" className="font-medium text-zinc-900 hover:underline">
          Core Web Vitals
        </Link>
        , an accessibility audit, a security review, and a page-resource breakdown,
        rendered as a downloadable HTML report with score gauges and an action
        plan.
      </p>

      <h2>Pricing</h2>
      <p>
        Tokens are shared across every APIScout product, the free tier includes
        25 tokens per month, and packs never expire — see the{' '}
        <Link href="/pricing" className="font-medium text-zinc-900 hover:underline">
          pricing page
        </Link>
        .
      </p>

      <h2>Get started</h2>
      <p>
        <Link href="/signup" className="font-medium text-zinc-900 hover:underline">
          Create a free account
        </Link>{' '}
        — no credit card required. Try it first with the{' '}
        <Link href="/tools/free-site-audit" className="font-medium text-zinc-900 hover:underline">
          free site audit tool
        </Link>
        , or read the{' '}
        <Link href="/docs/site-audit" className="font-medium text-zinc-900 hover:underline">
          API reference
        </Link>
        .
      </p>
    </div>
  );
}
