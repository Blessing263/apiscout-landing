import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Email Verification API — Validate Deliverability & Block Fake Signups — APIScout',
  description:
    'Verify any email in milliseconds: disposable-domain detection against a 5,700+ community blocklist, MX record + reverse-DNS validation, role-account and free-provider flags, and a 0–100 risk score with allow/review/block guidance. One REST call, predictable token pricing.',
  alternates: { canonical: 'https://apiscout.net/email-verification-api' },
  openGraph: {
    title: 'Email Verification API — APIScout',
    description:
      'Validate email deliverability and block fake signups with a single REST call. Disposable detection, MX validation, and a 0–100 risk score.',
    url: 'https://apiscout.net/email-verification-api',
    type: 'website',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'SoftwareApplication',
      name: 'APIScout Email Verification API',
      applicationCategory: 'DeveloperApplication',
      operatingSystem: 'Any',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      url: 'https://apiscout.net/email-verification-api',
      description:
        'REST API that validates email deliverability and scores signup fraud risk: disposable detection, MX and reverse-DNS validation, role-account and free-provider flags, and a 0–100 risk score.',
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'How does the email verification API detect disposable addresses?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Every domain is checked against a community-maintained blocklist of 5,700+ disposable and throwaway email providers, so burner addresses from services like Mailinator or Guerrilla Mail are flagged instantly.',
          },
        },
        {
          '@type': 'Question',
          name: 'Does it confirm the mailbox actually exists?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'It validates that the domain has working MX servers and performs a reverse-DNS check on them. It does not send a probe email, so verification is fast and never risks your sender reputation.',
          },
        },
        {
          '@type': 'Question',
          name: 'How much does an email check cost?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'One token per check. Tokens are unified across all APIScout products, the free tier includes 25 tokens every month, and top-up packs never expire.',
          },
        },
      ],
    },
  ],
};

export default function EmailVerificationApiSeoPage() {
  return (
    <div className="prose max-w-none">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <h1>Email Verification API</h1>
      <p className="lead">
        Validate any email address and score signup fraud risk in one REST call —
        before a fake account ever lands in your database. No probe emails, no
        sender-reputation risk, no infrastructure to maintain.
      </p>

      <h2>What you get</h2>
      <ul>
        <li>
          <strong>Disposable-domain detection</strong> — every domain is checked
          against a community-maintained blocklist of <strong>5,700+</strong>{' '}
          throwaway providers, not a stale hardcoded list.
        </li>
        <li>
          <strong>MX + reverse-DNS validation</strong> — confirms the domain has
          working mail servers and that those servers resolve, so undeliverable
          addresses are caught up front.
        </li>
        <li>
          <strong>Role &amp; free-provider flags</strong> — identifies{' '}
          <code>admin@</code>, <code>info@</code>, <code>support@</code> patterns
          and free webmail providers that correlate with low-intent signups.
        </li>
        <li>
          <strong>0–100 risk score</strong> — a single weighted score with a
          plain <code>allow</code> / <code>review</code> / <code>block</code>{' '}
          recommendation you can wire straight into your signup flow.
        </li>
      </ul>

      <h2>Quickstart</h2>
      <pre className="overflow-x-auto rounded-lg bg-zinc-900 p-4 text-sm text-zinc-200">
{`curl -X POST https://api.apiscout.net/v1/signup-risk/check \\
  -H "Authorization: Bearer sk_live_replace_me" \\
  -H "Content-Type: application/json" \\
  -d '{"email": "new.user@example.com"}'`}
      </pre>

      <p>Response (abridged):</p>
      <pre className="overflow-x-auto rounded-lg bg-zinc-900 p-4 text-sm text-zinc-200">
{`{
  "risk_score": 22,
  "risk_level": "low",
  "recommendation": "allow",
  "signals": {
    "email": {
      "domain": "example.com",
      "is_disposable": false,
      "is_free_provider": false,
      "is_role_account": false,
      "mx_valid": true
    }
  }
}`}
      </pre>

      <h2>Pricing</h2>
      <p>
        Each verification costs <strong>1 token</strong>. Tokens are unified
        across every APIScout product, so the same balance powers email checks,
        screenshots, site audits, and transcripts. The free tier includes 25
        tokens per month and top-up packs never expire — see the{' '}
        <Link href="/pricing" className="font-medium text-zinc-900 hover:underline">
          pricing page
        </Link>
        .
      </p>

      <h2>Use cases</h2>
      <ul>
        <li>
          Block burner emails at signup with the{' '}
          <Link href="/disposable-email-checker" className="font-medium text-zinc-900 hover:underline">
            disposable email checker
          </Link>
          .
        </li>
        <li>
          Score fraud risk on every registration via the{' '}
          <Link href="/products/signup-risk" className="font-medium text-zinc-900 hover:underline">
            Signup Risk product
          </Link>
          .
        </li>
        <li>
          <Link href="/docs/signup-risk" className="font-medium text-zinc-900 hover:underline">
            Full API reference
          </Link>{' '}
          with every signal and error code.
        </li>
      </ul>

      <h2>Get started</h2>
      <p>
        <Link href="/signup" className="font-medium text-zinc-900 hover:underline">
          Create a free account
        </Link>{' '}
        — no credit card required, 25 tokens every month. Want to try it without
        signing up? Use the{' '}
        <Link href="/tools/email-risk-check" className="font-medium text-zinc-900 hover:underline">
          free email risk checker
        </Link>
        .
      </p>
    </div>
  );
}
