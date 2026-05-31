'use client';

import Link from 'next/link';
import { Check, Loader2 } from 'lucide-react';
import type { PlanInfo } from '@three-api/shared';

interface PricingCardProps {
  plan: PlanInfo;
  pending?: boolean;
  /** Invoked for paid plans. The free plan always links to signup. */
  onChoose?: () => void;
}

export function PricingCard({ plan, pending = false, onChoose }: PricingCardProps) {
  const isPaid = plan.name === 'starter' || plan.name === 'pro' || plan.name === 'scale';

  const ctaClasses = `mt-8 flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3 text-center text-sm font-semibold transition-all disabled:cursor-not-allowed disabled:opacity-60 ${
    plan.featured
      ? 'bg-zinc-900 text-white hover:bg-zinc-800'
      : 'border border-zinc-300 text-zinc-700 hover:border-zinc-400'
  }`;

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

      {isPaid ? (
        <button type="button" onClick={onChoose} disabled={pending} className={ctaClasses}>
          {pending && <Loader2 className="h-4 w-4 animate-spin" />}
          {pending ? 'Starting checkout…' : plan.ctaLabel}
        </button>
      ) : (
        <Link href="/signup" className={ctaClasses}>
          {plan.ctaLabel}
        </Link>
      )}
    </div>
  );
}
