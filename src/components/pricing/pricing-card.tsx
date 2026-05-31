import Link from 'next/link';
import { Check } from 'lucide-react';
import type { PlanInfo } from '@three-api/shared';

interface PricingCardProps {
  plan: PlanInfo;
}

export function PricingCard({ plan }: PricingCardProps) {
  return (
    <div
      className={`relative rounded-2xl border p-8 ${
        plan.featured
          ? 'border-zinc-900 bg-white shadow-xl ring-1 ring-zinc-900'
          : 'border-zinc-200 bg-white'
      }`}
    >
      {plan.featured && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-zinc-900 px-4 py-1 text-xs font-semibold text-white">
          Most Popular
        </span>
      )}

      <h3 className="text-lg font-semibold text-zinc-900">{plan.label}</h3>

      <div className="mt-4">
        {plan.priceMonthly === null ? (
          <span className="text-4xl font-bold text-zinc-900">Custom</span>
        ) : (
          <>
            <span className="text-4xl font-bold text-zinc-900">${plan.priceMonthly}</span>
            <span className="text-zinc-500">/month</span>
          </>
        )}
      </div>

      <ul className="mt-8 space-y-3">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start gap-3">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
            <span className="text-sm text-zinc-600">{feature}</span>
          </li>
        ))}
      </ul>

      <Link
        href={plan.name === 'scale' ? 'mailto:sales@apiscout.net' : '/signup'}
        className={`mt-8 block rounded-xl px-6 py-3 text-center text-sm font-semibold transition-all ${
          plan.featured
            ? 'bg-zinc-900 text-white hover:bg-zinc-800'
            : 'border border-zinc-300 text-zinc-700 hover:border-zinc-400'
        }`}
      >
        {plan.ctaLabel}
      </Link>
    </div>
  );
}
