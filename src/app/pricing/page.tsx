import type { Metadata } from 'next';
import { PricingInteractive } from '@/components/pricing/pricing-interactive';

export const metadata: Metadata = {
  title: 'Pricing — Token-Based Plans from Free to Scale',
  description:
    'Free plan with 25 tokens/month. Paid plans from $15/month. One-time top-up packs from $5. One token per API call across YouTube transcripts, signup risk, rendering, and site audits. No hidden fees.',
  alternates: { canonical: 'https://apiscout.net/pricing' },
};

interface PricingPageProps {
  searchParams: Promise<{ checkout?: string }>;
}

export default async function PricingPage({ searchParams }: PricingPageProps) {
  const { checkout } = await searchParams;
  const checkoutStatus = checkout === 'success' || checkout === 'cancelled' ? checkout : undefined;

  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <h1 className="text-center text-4xl font-bold tracking-tight text-zinc-900">
          Simple, token-based pricing
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-zinc-600">
          One token per API call across all five products — transcripts, content extraction, signup risk, rendering, and site audits.
          AI-organize costs ~1 token per 28k characters. Plan tokens refresh monthly; top-up packs never expire.
        </p>
        <p className="mx-auto mt-2 text-center text-sm text-zinc-400">
          5 free transcripts a day with no account. Create a free account for 25 tokens every month.
        </p>

        {/* Token cost table */}
        <div className="mx-auto mt-12 max-w-2xl overflow-hidden rounded-xl border border-zinc-200">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-zinc-200 bg-zinc-50">
                <th className="px-4 py-3 font-semibold text-zinc-900">API</th>
                <th className="px-4 py-3 font-semibold text-zinc-900">Action</th>
                <th className="px-4 py-3 text-right font-semibold text-zinc-900">Token cost</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              <tr><td className="px-4 py-2.5 font-medium text-zinc-800">YouTube Transcript</td><td className="px-4 py-2.5 text-zinc-600">Extract transcript from a video</td><td className="px-4 py-2.5 text-right tabular-nums text-zinc-900">1 token</td></tr>
              <tr><td className="px-4 py-2.5 font-medium text-zinc-800">AI Organize</td><td className="px-4 py-2.5 text-zinc-600">~1 token per 28,000 characters (1–8 max)</td><td className="px-4 py-2.5 text-right tabular-nums text-zinc-900">1–8 tokens</td></tr>
              <tr><td className="px-4 py-2.5 font-medium text-zinc-800">Signup Risk</td><td className="px-4 py-2.5 text-zinc-600">Score an email and IP for fraud risk</td><td className="px-4 py-2.5 text-right tabular-nums text-zinc-900">1 token</td></tr>
              <tr><td className="px-4 py-2.5 font-medium text-zinc-800">Rendering</td><td className="px-4 py-2.5 text-zinc-600">Screenshot or PDF of any URL</td><td className="px-4 py-2.5 text-right tabular-nums text-zinc-900">1 token</td></tr>
              <tr><td className="px-4 py-2.5 font-medium text-zinc-800">Site Audit</td><td className="px-4 py-2.5 text-zinc-600">Technology stack, SEO, structured data</td><td className="px-4 py-2.5 text-right tabular-nums text-zinc-900">1 token</td></tr>
            </tbody>
          </table>
        </div>
        <p className="mx-auto mt-3 max-w-2xl text-center text-xs text-zinc-400">
          Failed or blocked API calls are never charged. Tokens are automatically refunded if something goes wrong.
        </p>

        {/* Plans + token packs (interactive: auth-aware Stripe checkout) */}
        <PricingInteractive checkoutStatus={checkoutStatus} />

        {/* FAQ */}
        <div className="mx-auto mt-24 max-w-3xl">
          <h2 className="text-center text-2xl font-bold text-zinc-900">
            Frequently asked questions
          </h2>
          <dl className="mt-8 space-y-6">
            <div>
              <dt className="font-semibold text-zinc-900">What is a token?</dt>
              <dd className="mt-2 text-sm text-zinc-600">
                A token is the unit you spend across all five products. Extracting a transcript, converting
                a signup, rendering a screenshot, or auditing a site all cost 1 token each. AI-organizing
                a transcript costs ~1 token per 28,000 characters (1–8 tokens max).
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-zinc-900">Do my tokens roll over or expire?</dt>
              <dd className="mt-2 text-sm text-zinc-600">
                Monthly plan tokens reset at the start of each billing period (they don&apos;t roll over).
                Top-up packs you purchase never expire and are always spent after your monthly allotment.
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-zinc-900">What happens if I run out?</dt>
              <dd className="mt-2 text-sm text-zinc-600">
                Buy a one-time top-up pack at any time, or move to a higher plan. Failed or unavailable
                API calls are never charged, and we refund tokens automatically if something goes wrong.
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-zinc-900">Is there a free option?</dt>
              <dd className="mt-2 text-sm text-zinc-600">
                Yes — 5 free YouTube transcripts per day with no account. A free account gives you 25 tokens
                every month to use across all five products, plus AI organize and all export formats.
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-zinc-900">Can I cancel anytime?</dt>
              <dd className="mt-2 text-sm text-zinc-600">
                Yes. Manage or cancel your subscription from your dashboard at any time — you keep access
                and your remaining tokens until the end of the current billing period.
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
