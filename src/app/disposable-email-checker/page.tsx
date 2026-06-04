import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Disposable Email Checker API — Detect Temporary & Throwaway Addresses — APIScout',
  description:
    'Detect disposable, temporary, and throwaway email addresses in real time against a 5,700+ domain community blocklist. One REST call returns a boolean flag plus MX validation and a fraud risk score. Stop burner signups before they cost you.',
  alternates: { canonical: 'https://apiscout.net/disposable-email-checker' },
  openGraph: {
    title: 'Disposable Email Checker API — APIScout',
    description:
      'Detect temporary and throwaway email addresses in real time against a 5,700+ domain blocklist.',
    url: 'https://apiscout.net/disposable-email-checker',
    type: 'website',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'SoftwareApplication',
      name: 'APIScout Disposable Email Checker',
      applicationCategory: 'DeveloperApplication',
      operatingSystem: 'Any',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      url: 'https://apiscout.net/disposable-email-checker',
      description:
        'REST API that detects disposable, temporary, and throwaway email addresses against a 5,700+ domain community blocklist, with MX validation and a fraud risk score.',
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'How many disposable email domains are detected?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'The checker matches every domain against a community-maintained blocklist of 5,700+ disposable and throwaway providers, updated regularly.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can I try the disposable email checker for free?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. A free email risk checker tool runs with no account, and a free APIScout account includes 25 tokens every month for API access.',
          },
        },
      ],
    },
  ],
};

export default function DisposableEmailCheckerSeoPage() {
  return (
    <div className="prose max-w-none">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <h1>Disposable Email Checker</h1>
      <p className="lead">
        Catch temporary and throwaway email addresses the moment a user types
        them. APIScout checks every domain against a community-maintained
        blocklist of <strong>5,700+</strong> disposable providers — kept current,
        so you are not relying on a list someone hardcoded years ago.
      </p>

      <h2>Why block disposable emails?</h2>
      <ul>
        <li>
          <strong>Burner accounts skew your metrics</strong> — trial abuse, fake
          conversions, and inflated signup counts all start with a throwaway
          address.
        </li>
        <li>
          <strong>They never convert</strong> — a user who hides behind a
          10-minute inbox is not coming back to pay.
        </li>
        <li>
          <strong>They enable abuse</strong> — promo-code farming and multi-account
          fraud both depend on an endless supply of free addresses.
        </li>
      </ul>

      <h2>What the check returns</h2>
      <ul>
        <li>
          <strong><code>is_disposable</code></strong> — true when the domain is on
          the throwaway blocklist.
        </li>
        <li>
          <strong><code>mx_valid</code></strong> — whether the domain has working
          mail servers at all.
        </li>
        <li>
          <strong><code>is_role_account</code></strong> and{' '}
          <strong><code>is_free_provider</code></strong> — extra low-intent
          signals.
        </li>
        <li>
          <strong><code>risk_score</code></strong> (0–100) with an{' '}
          <code>allow</code> / <code>review</code> / <code>block</code>{' '}
          recommendation.
        </li>
      </ul>

      <h2>Quickstart</h2>
      <pre className="overflow-x-auto rounded-lg bg-zinc-900 p-4 text-sm text-zinc-200">
{`curl -X POST https://api.apiscout.net/v1/signup-risk/check \\
  -H "Authorization: Bearer sk_live_replace_me" \\
  -H "Content-Type: application/json" \\
  -d '{"email": "throwaway@mailinator.com"}'`}
      </pre>

      <p>Response (abridged):</p>
      <pre className="overflow-x-auto rounded-lg bg-zinc-900 p-4 text-sm text-zinc-200">
{`{
  "risk_score": 78,
  "risk_level": "high",
  "recommendation": "block",
  "signals": {
    "email": {
      "domain": "mailinator.com",
      "is_disposable": true,
      "mx_valid": true
    }
  }
}`}
      </pre>

      <h2>Pricing</h2>
      <p>
        One check costs <strong>1 token</strong>. The free tier includes 25
        tokens every month and packs never expire — see the{' '}
        <Link href="/pricing" className="font-medium text-zinc-900 hover:underline">
          pricing page
        </Link>
        .
      </p>

      <h2>Related</h2>
      <ul>
        <li>
          <Link href="/email-verification-api" className="font-medium text-zinc-900 hover:underline">
            Email Verification API
          </Link>{' '}
          — the full deliverability and risk-scoring product.
        </li>
        <li>
          <Link href="/tools/email-risk-check" className="font-medium text-zinc-900 hover:underline">
            Free email risk checker
          </Link>{' '}
          — try it with no account.
        </li>
        <li>
          <Link href="/docs/signup-risk" className="font-medium text-zinc-900 hover:underline">
            API reference
          </Link>
          .
        </li>
      </ul>

      <h2>Get started</h2>
      <p>
        <Link href="/signup" className="font-medium text-zinc-900 hover:underline">
          Create a free account
        </Link>{' '}
        — no credit card required.
      </p>
    </div>
  );
}
