import { PLANS } from '@three-api/shared';
import type { PlanInfo } from '@three-api/shared';
import { PricingCard } from '@/components/pricing/pricing-card';

const plans = Object.values(PLANS) as PlanInfo[];

export default function PricingPage() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <h1 className="text-center text-4xl font-bold tracking-tight text-zinc-900">
          Simple, transparent pricing
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-zinc-600">
          Start free, scale as you grow. No hidden fees. Cancel anytime.
        </p>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {plans.map((plan) => (
            <PricingCard key={plan.name} plan={plan} />
          ))}
        </div>

        <div className="mx-auto mt-16 max-w-3xl">
          <h2 className="text-center text-2xl font-bold text-zinc-900">
            Frequently asked questions
          </h2>
          <dl className="mt-8 space-y-6">
            <div>
              <dt className="font-semibold text-zinc-900">What counts as a YouTube transcript?</dt>
              <dd className="mt-2 text-sm text-zinc-600">
                One transcript = one successful extraction from a YouTube video URL. AI-organized transcripts count as one. Invalid or unavailable videos do not count toward your quota.
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-zinc-900">What counts as a render?</dt>
              <dd className="mt-2 text-sm text-zinc-600">
                One render = one screenshot or one PDF generation. Full-page screenshots count as one render regardless of page height.
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-zinc-900">How does overage work on the Pro plan?</dt>
              <dd className="mt-2 text-sm text-zinc-600">
                Once you exceed your monthly included quota, additional requests are billed at the overage rate shown in your dashboard. Overage is invoiced at the end of each billing period.
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-zinc-900">Can I cancel anytime?</dt>
              <dd className="mt-2 text-sm text-zinc-600">
                Yes. You can cancel your subscription at any time. You will retain access until the end of your current billing period.
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-zinc-900">Do you offer annual billing?</dt>
              <dd className="mt-2 text-sm text-zinc-600">
                Annual billing is available for Pro and Scale plans. Contact sales to switch to annual and save 20%.
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
