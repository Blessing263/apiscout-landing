import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Screenshot API — Capture Any Website with Headless Chrome — APIScout',
  description:
    'Capture pixel-perfect screenshots of any URL at up to 4K with a single REST call. Full-page or viewport, custom device scale, PNG output, and network-idle waiting so JavaScript-rendered pages capture correctly. Self-hosted Chromium, predictable token pricing.',
  alternates: { canonical: 'https://apiscout.net/screenshot-api' },
  openGraph: {
    title: 'Screenshot API — APIScout',
    description:
      'Capture pixel-perfect website screenshots at up to 4K with one REST call. Full-page, custom viewport, network-idle waiting.',
    url: 'https://apiscout.net/screenshot-api',
    type: 'website',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'SoftwareApplication',
      name: 'APIScout Screenshot API',
      applicationCategory: 'DeveloperApplication',
      operatingSystem: 'Any',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      url: 'https://apiscout.net/screenshot-api',
      description:
        'REST API that captures pixel-perfect website screenshots up to 4K on self-hosted headless Chrome, with full-page or viewport capture, custom viewports, and network-idle waiting.',
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Does the screenshot API render JavaScript-heavy pages?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. It runs real headless Chrome and can wait for network idle, so single-page apps and lazy-loaded content render fully before the screenshot is taken.',
          },
        },
        {
          '@type': 'Question',
          name: 'What does a screenshot cost?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'One token per screenshot. Tokens are unified across all APIScout products, the free tier includes 25 tokens every month, and packs never expire.',
          },
        },
      ],
    },
  ],
};

export default function ScreenshotApiSeoPage() {
  return (
    <div className="prose max-w-none">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <h1>Screenshot API</h1>
      <p className="lead">
        Turn any URL into a pixel-perfect image with one REST call. Built on
        self-hosted headless Chrome, so JavaScript-rendered pages capture exactly
        as a real browser sees them — no missing content, no infrastructure for
        you to run.
      </p>

      <h2>What you get</h2>
      <ul>
        <li>
          <strong>Full-page or viewport capture</strong> — grab the entire scroll
          height or just the fold, at resolutions up to <strong>4K</strong> with a
          configurable device scale factor.
        </li>
        <li>
          <strong>Custom viewports</strong> — set exact dimensions (320px to
          3840px) to render mobile, tablet, or desktop layouts.
        </li>
        <li>
          <strong>Network-idle waiting</strong> — wait for DOM-content-loaded,
          full load, or network idle so lazy content and SPA routes finish
          rendering before the shot is taken.
        </li>
        <li>
          <strong>SSRF-protected</strong> — every URL is DNS-resolved and IP-validated
          before Chrome ever navigates, so the renderer cannot be pointed at
          internal hosts.
        </li>
      </ul>

      <h2>Quickstart</h2>
      <pre className="overflow-x-auto rounded-lg bg-zinc-900 p-4 text-sm text-zinc-200">
{`curl -X POST https://api.apiscout.net/v1/render/screenshot \\
  -H "Authorization: Bearer sk_live_replace_me" \\
  -H "Content-Type: application/json" \\
  -d '{
    "url": "https://example.com",
    "full_page": true,
    "format": "png",
    "viewport": { "width": 1440, "height": 900 },
    "wait_until": "networkidle"
  }'`}
      </pre>

      <p>Response:</p>
      <pre className="overflow-x-auto rounded-lg bg-zinc-900 p-4 text-sm text-zinc-200">
{`{
  "job_id": "rj_123",
  "status": "succeeded",
  "artifact_url": "https://api.apiscout.net/v1/render/artifacts/rj_123.png",
  "expires_at": "2026-06-04T18:00:00Z"
}`}
      </pre>

      <h2>Pricing</h2>
      <p>
        Each screenshot costs <strong>1 token</strong>. Tokens are shared across
        every APIScout product, the free tier includes 25 tokens per month, and
        packs never expire — see the{' '}
        <Link href="/pricing" className="font-medium text-zinc-900 hover:underline">
          pricing page
        </Link>
        .
      </p>

      <h2>Use cases</h2>
      <ul>
        <li>Open-graph and social preview images generated on demand.</li>
        <li>Visual archiving and change monitoring of competitor pages.</li>
        <li>Thumbnails for link previews, dashboards, and reports.</li>
        <li>
          Need PDFs instead? See the{' '}
          <Link href="/url-to-pdf-api" className="font-medium text-zinc-900 hover:underline">
            URL-to-PDF API
          </Link>
          .
        </li>
      </ul>

      <h2>Get started</h2>
      <p>
        <Link href="/signup" className="font-medium text-zinc-900 hover:underline">
          Create a free account
        </Link>{' '}
        — no credit card required. Try it first with the{' '}
        <Link href="/tools/free-screenshot" className="font-medium text-zinc-900 hover:underline">
          free screenshot tool
        </Link>
        , or read the{' '}
        <Link href="/docs/rendering/screenshot" className="font-medium text-zinc-900 hover:underline">
          screenshot API reference
        </Link>
        .
      </p>
    </div>
  );
}
