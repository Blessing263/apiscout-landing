import type { Metadata } from 'next';
import { PricingInteractive } from '@/components/pricing/pricing-interactive';

export const metadata: Metadata = {
  title: 'Pricing — Token-Based Plans from Free to Scale',
  description:
    'Free plan with 25 tokens/month. Paid plans from $15/month. One-time top-up packs from $5. One token = one transcript. No hidden fees.',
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
          One token = one transcript. AI-organize a video for ~1 token per 28k characters.
          Plan tokens refresh monthly; top-up packs never expire.
        </p>
        <p className="mx-auto mt-2 text-center text-sm text-zinc-400">
          No account needed for 5 free transcripts a day. Create a free account for 25 tokens every month.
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
                A token is the unit you spend. Extracting one transcript costs 1 token. AI-organizing
                a transcript costs about 1 token per 28,000 characters (so a ~10-minute video is 1 token,
                a ~1-hour video about 3) — you only pay for the AI work actually done.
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
                videos are never charged, and we refund tokens automatically if extraction fails.
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-zinc-900">Is there a free option?</dt>
              <dd className="mt-2 text-sm text-zinc-600">
                Yes — 5 free transcripts per day with no account, and a free account gives you 25 tokens
                every month plus AI organize and all export formats.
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
