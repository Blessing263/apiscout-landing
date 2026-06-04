import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Core Web Vitals API — Measure LCP, CLS & Performance — APIScout',
  description:
    'Measure Core Web Vitals for any URL with real Chromium and Playwright. The APIScout site-audit report scores performance, accessibility, SEO, and security, with a page-resource breakdown and an action plan — delivered as a downloadable HTML report.',
  alternates: { canonical: 'https://apiscout.net/core-web-vitals-api' },
  openGraph: {
    title: 'Core Web Vitals API — APIScout',
    description:
      'Measure Core Web Vitals and get a full performance, accessibility, SEO, and security report for any URL.',
    url: 'https://apiscout.net/core-web-vitals-api',
    type: 'website',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'SoftwareApplication',
      name: 'APIScout Core Web Vitals API',
      applicationCategory: 'DeveloperApplication',
      operatingSystem: 'Any',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      url: 'https://apiscout.net/core-web-vitals-api',
      description:
        'REST API that measures Core Web Vitals on real Chromium and returns a full site-audit report scoring performance, accessibility, SEO, and security with a page-resource breakdown and action plan.',
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Which Core Web Vitals are measured?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Load and rendering metrics are captured from a real Chromium session and scored on a 0–100 performance gauge, alongside accessibility, SEO, and security scores.',
          },
        },
        {
          '@type': 'Question',
          name: 'What format is the report delivered in?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'A downloadable HTML report with score gauges, a page-resource breakdown, and a prioritized action plan. The full report costs 10 tokens.',
          },
        },
      ],
    },
  ],
};

export default function CoreWebVitalsApiSeoPage() {
  return (
    <div className="prose max-w-none">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <h1>Core Web Vitals API</h1>
      <p className="lead">
        Measure how a real browser experiences any page. The APIScout site-audit
        report runs the target URL through self-hosted Chromium and Playwright,
        captures Core Web Vitals, and returns a client-ready report scoring
        performance, accessibility, SEO, and security.
      </p>

      <h2>What the report covers</h2>
      <ul>
        <li>
          <strong>Core Web Vitals &amp; performance</strong> — load timing and
          rendering metrics captured from a real Chromium session, scored on a
          0–100 gauge.
        </li>
        <li>
          <strong>Accessibility audit</strong> — checks for common WCAG issues so
          you know where a page fails assistive technology.
        </li>
        <li>
          <strong>Security review</strong> — inspects response headers and
          transport security for missing protections.
        </li>
        <li>
          <strong>Page-resource breakdown</strong> — total HTML size and image,
          script, and CSS counts, so you can see what is making a page heavy.
        </li>
        <li>
          <strong>Action plan</strong> — prioritized, plain-English fixes rendered
          into a downloadable HTML report with score gauges.
        </li>
      </ul>

      <h2>Quickstart</h2>
      <pre className="overflow-x-auto rounded-lg bg-zinc-900 p-4 text-sm text-zinc-200">
{`curl -X POST https://api.apiscout.net/v1/site-audit/report \\
  -H "Authorization: Bearer sk_live_replace_me" \\
  -H "Content-Type: application/json" \\
  -d '{"url": "https://example.com"}'`}
      </pre>

      <p>
        The response includes the four section scores (performance,
        accessibility, SEO, security) and a link to the generated HTML report.
      </p>

      <h2>Pricing</h2>
      <p>
        The full report costs <strong>10 tokens</strong>; a lightweight
        tech/SEO check via the{' '}
        <Link href="/website-audit-api" className="font-medium text-zinc-900 hover:underline">
          Website Audit API
        </Link>{' '}
        costs 1 token. Tokens are shared across every product, the free tier
        includes 25 tokens per month, and packs never expire — see the{' '}
        <Link href="/pricing" className="font-medium text-zinc-900 hover:underline">
          pricing page
        </Link>
        .
      </p>

      <h2>Use cases</h2>
      <ul>
        <li>Agencies producing white-label site-health reports for clients.</li>
        <li>Pre-launch performance and accessibility gates in CI.</li>
        <li>Ongoing monitoring of marketing pages and competitor sites.</li>
      </ul>

      <h2>Get started</h2>
      <p>
        <Link href="/signup" className="font-medium text-zinc-900 hover:underline">
          Create a free account
        </Link>{' '}
        — no credit card required. Preview the report on any URL with the{' '}
        <Link href="/tools/free-site-audit" className="font-medium text-zinc-900 hover:underline">
          free site audit tool
        </Link>
        .
      </p>
    </div>
  );
}
