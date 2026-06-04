
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: "Introducing APIScout: One Platform for Signup Risk, Rendering, and Site Audits",
  description: "Launch announcement: APIScout brings signup risk scoring, website rendering, and site auditing into a single API platform.",
  alternates: { canonical: `https://apiscout.net/blog/introducing-three-api` },
};

export default function BlogPostPage() {
  return (
    <div className="prose prose-zinc mx-auto max-w-3xl px-6 py-24 prose-h2:mt-12 prose-h2:mb-4 prose-p:leading-relaxed">
      <h1>Introducing APIScout: One Platform for Signup Risk, Rendering, and Site Audits</h1>
      <p className="text-sm text-zinc-400">May 20, 2026 · Product · Launch</p>

      <p>
        We built APIScout because every SaaS needs these capabilities, and no one was
        offering them under one roof with a single API key and predictable token-based
        billing.
      </p>

      <h2>Why we built it</h2>

      <p>
        Every signup form needs fraud protection. Every SaaS dashboard needs screenshots.
        Every competitor analysis needs site audits. These are infrastructure problems
        every developer faces, and they should be solved once — by us.
      </p>

      <p>
        The alternatives are fragmented: one vendor for email verification, another for
        screenshots, a third for tech detection. Each comes with its own API key, billing
        cycle, rate limits, and dashboard. We wanted one platform, one key, one token
        wallet — and one predictable bill.
      </p>

      <h2>What's included</h2>

      <ul>
        <li>
          <strong>Signup Risk.</strong> Disposable email detection across 5,700+ known
          throwaway domains. Role account detection (admin@, info@, noreply@). MX record
          validation with reverse DNS. IP intelligence via ipinfo.io. Weighted scoring
          from 0–100 with clear reasons attached to every verdict.
        </li>
        <li>
          <strong>Page Rendering.</strong> Pixel-perfect screenshots and PDF generation
          from any URL, powered by headless Chromium. Configurable viewports, full-page
          capture, network-idle waiting, and SSRF protection built in — no private-network
          leakage.
        </li>
        <li>
          <strong>Site Audit.</strong> Technology stack detection across 20+ frameworks,
          CMS platforms, CDNs, and analytics providers. SEO metadata extraction
          (title, description, OG/Twitter cards). robots.txt discovery and sitemap URL
          extraction. JSON-LD structured data parsing with actionable SEO warnings.
        </li>
        <li>
          <strong>YouTube Transcript.</strong> Extract full transcripts from any YouTube
          video. Optional AI organization via DeepSeek reformats spoken-word text into
          clean, sectioned Markdown. Free consumer tool available with no sign-up.
        </li>
      </ul>

      <h2>How pricing works</h2>

      <p>
        Everything runs on a single token wallet. Extracting a transcript costs 1 token.
        Checking a signup costs 1 token. Rendering a screenshot costs 1 token. Auditing
        a site costs 1 token. AI organization scales with content length — roughly 1
        token per 28,000 characters.
      </p>

      <p>
        The Free plan gives you 25 tokens every month. Starter is $15/month for 3,000
        tokens. Pro is $39/month for 8,000. And one-time top-up packs start at $5 for 150
        tokens that never expire. No surprises, no per-product quotas, no hidden fees.
      </p>

      <h2>Get started in under five minutes</h2>

      <p>
        Create a free account, grab your API key, and make your first request. The
        playground lets you try every endpoint right in the browser — no curl needed.
      </p>

      <p>
        <Link href="/signup" className="font-semibold text-zinc-900 underline">
          Sign up for free
        </Link>
        {' · '}
        <Link href="/playground" className="font-semibold text-zinc-900 underline">
          Try the playground
        </Link>
        {' · '}
        <Link href="/pricing" className="font-semibold text-zinc-900 underline">
          See pricing
        </Link>
      </p>
    </div>
  );
}
