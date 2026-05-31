import Link from 'next/link';
import { PLANS, TOKEN_PACKS } from '@three-api/shared';
import type { PlanInfo } from '@three-api/shared';
import { PricingCard } from '@/components/pricing/pricing-card';

const plans = Object.values(PLANS) as PlanInfo[];

export default function PricingPage() {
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

        {/* Subscription plans */}
        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {plans.map((plan) => (
            <PricingCard key={plan.name} plan={plan} />
          ))}
        </div>

        {/* One-time top-up packs */}
        <div className="mx-auto mt-24 max-w-5xl">
          <h2 className="text-center text-2xl font-bold text-zinc-900">Need more? Top up anytime</h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-sm text-zinc-600">
            One-time token packs that <span className="font-medium text-zinc-800">never expire</span> and
            stack on top of your monthly plan. Great for occasional spikes without upgrading.
          </p>

          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {TOKEN_PACKS.map((pack) => (
              <div key={pack.id} className="rounded-2xl border border-zinc-200 bg-white p-8 text-center">
                <h3 className="text-lg font-semibold text-zinc-900">{pack.label}</h3>
                <div className="mt-4">
                  <span className="text-4xl font-bold text-zinc-900">{pack.priceLabel}</span>
                </div>
                <p className="mt-2 text-sm text-zinc-600">
                  {pack.tokens.toLocaleString()} tokens
                </p>
                <p className="mt-1 text-xs text-zinc-400">
                  ${(pack.priceUsd / pack.tokens).toFixed(3)} / token
                </p>
                <Link
                  href="/signup"
                  className="mt-6 block rounded-xl border border-zinc-300 px-6 py-3 text-sm font-semibold text-zinc-700 transition-colors hover:border-zinc-400"
                >
                  Get {pack.tokens.toLocaleString()} tokens
                </Link>
              </div>
            ))}
          </div>
          <p className="mt-6 text-center text-xs text-zinc-400">
            Buy top-up packs from your dashboard after signing in.
          </p>
        </div>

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
