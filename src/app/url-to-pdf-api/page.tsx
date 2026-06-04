import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'URL to PDF API — Convert Web Pages to Print-Ready PDFs — APIScout',
  description:
    'Convert any URL or HTML page into a print-ready PDF with one REST call. Configurable paper size, margins, background printing, and network-idle waiting on self-hosted headless Chrome. Predictable token pricing, no browser infrastructure to run.',
  alternates: { canonical: 'https://apiscout.net/url-to-pdf-api' },
  openGraph: {
    title: 'URL to PDF API — APIScout',
    description:
      'Convert any web page into a print-ready PDF with one REST call. Paper size, margins, and background printing.',
    url: 'https://apiscout.net/url-to-pdf-api',
    type: 'website',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'SoftwareApplication',
      name: 'APIScout URL to PDF API',
      applicationCategory: 'DeveloperApplication',
      operatingSystem: 'Any',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      url: 'https://apiscout.net/url-to-pdf-api',
      description:
        'REST API that converts any URL into a print-ready PDF on self-hosted headless Chrome, with configurable paper size, margins, background printing, and network-idle waiting.',
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Can the PDF API keep background colors and images?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. Set print_background to true to retain colors, gradients, and background images that browsers strip from print output by default.',
          },
        },
        {
          '@type': 'Question',
          name: 'What does a PDF conversion cost?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'One token per PDF. Tokens are unified across all APIScout products, the free tier includes 25 tokens every month, and packs never expire.',
          },
        },
      ],
    },
  ],
};

export default function UrlToPdfApiSeoPage() {
  return (
    <div className="prose max-w-none">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <h1>URL to PDF API</h1>
      <p className="lead">
        Convert any web page into a print-ready PDF with one REST call. Built on
        self-hosted headless Chrome, so the PDF matches what a real browser prints
        — fonts, layout, backgrounds, and all.
      </p>

      <h2>What you get</h2>
      <ul>
        <li>
          <strong>Configurable paper &amp; margins</strong> — choose paper size
          (A4, Letter, and more) and exact margins per side.
        </li>
        <li>
          <strong>Background printing</strong> — keep colors, gradients, and
          background images that browsers strip from print by default.
        </li>
        <li>
          <strong>Network-idle waiting</strong> — wait for the page to finish
          loading so dynamic content and charts render before the PDF is produced.
        </li>
        <li>
          <strong>SSRF-protected</strong> — URLs are DNS-resolved and IP-validated
          before Chrome navigates.
        </li>
      </ul>

      <h2>Quickstart</h2>
      <pre className="overflow-x-auto rounded-lg bg-zinc-900 p-4 text-sm text-zinc-200">
{`curl -X POST https://api.apiscout.net/v1/render/pdf \\
  -H "Authorization: Bearer sk_live_replace_me" \\
  -H "Content-Type: application/json" \\
  -d '{
    "url": "https://example.com/report",
    "paper": "A4",
    "print_background": true,
    "margin": { "top": "16mm", "right": "12mm", "bottom": "16mm", "left": "12mm" },
    "wait_until": "networkidle"
  }'`}
      </pre>

      <p>Response:</p>
      <pre className="overflow-x-auto rounded-lg bg-zinc-900 p-4 text-sm text-zinc-200">
{`{
  "job_id": "rj_456",
  "status": "succeeded",
  "artifact_url": "https://api.apiscout.net/v1/render/artifacts/rj_456.pdf",
  "expires_at": "2026-06-04T18:00:00Z"
}`}
      </pre>

      <h2>Pricing</h2>
      <p>
        Each PDF costs <strong>1 token</strong>. Tokens are shared across every
        APIScout product, the free tier includes 25 tokens per month, and packs
        never expire — see the{' '}
        <Link href="/pricing" className="font-medium text-zinc-900 hover:underline">
          pricing page
        </Link>
        .
      </p>

      <h2>Use cases</h2>
      <ul>
        <li>Invoices, receipts, and statements generated from an HTML template.</li>
        <li>Archived snapshots of web pages for compliance and records.</li>
        <li>On-demand PDF exports of dashboards and reports.</li>
        <li>
          Need an image instead? See the{' '}
          <Link href="/screenshot-api" className="font-medium text-zinc-900 hover:underline">
            Screenshot API
          </Link>
          .
        </li>
      </ul>

      <h2>Get started</h2>
      <p>
        <Link href="/signup" className="font-medium text-zinc-900 hover:underline">
          Create a free account
        </Link>{' '}
        — no credit card required. Read the{' '}
        <Link href="/docs/rendering/pdf" className="font-medium text-zinc-900 hover:underline">
          PDF API reference
        </Link>{' '}
        for every parameter.
      </p>
    </div>
  );
}
