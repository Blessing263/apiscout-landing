'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { PLANS, TOKEN_PACKS } from '@three-api/shared';
import type { PlanInfo } from '@three-api/shared';
import { PricingCard } from '@/components/pricing/pricing-card';
import { useCheckout } from '@/components/pricing/use-checkout';

const plans = Object.values(PLANS) as PlanInfo[];

interface PricingInteractiveProps {
  /** Set from Stripe's return redirect (?checkout=success|cancelled). */
  checkoutStatus?: 'success' | 'cancelled';
}

// Interactive pricing surface: subscription plan cards + one-time token packs.
// Lives in a client component so checkout (auth check → Stripe redirect) can run
// on click; the page shell (headings, FAQ) stays server-rendered.
export function PricingInteractive({ checkoutStatus }: PricingInteractiveProps) {
  const { pendingId, error, start } = useCheckout();
  // Track the signed-in user's current plan so the matching card can show a
  // "Your current plan" badge and disable re-purchase. Null = unknown (loading
  // or anonymous).
  const [currentPlan, setCurrentPlan] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch('/api/wallet', { credentials: 'include' })
      .then((r) => r.json().catch(() => null))
      .then((data) => {
        if (cancelled) return;
        if (data?.authenticated && typeof data.plan === 'string') {
          setCurrentPlan(data.plan);
        }
      })
      .catch(() => { /* non-fatal */ });
    return () => {
      cancelled = true;
    };
  }, []);

  // Fire a purchase conversion event when the user returns from a successful
  // Stripe checkout (only once, even if the component re-renders).
  useEffect(() => {
    if (checkoutStatus !== 'success') return;
    try {
      const w = window as unknown as Record<string, unknown>;
      const fn = w.apiscout_track_conversion;
      if (typeof fn === 'function') fn('purchase');
    } catch { /* analytics must never break the UI */ }
  }, [checkoutStatus]);

  return (
    <>
      {checkoutStatus === 'success' && (
        <div className="mx-auto mt-10 max-w-xl rounded-xl border border-emerald-200 bg-emerald-50 px-5 py-4 text-center">
          <p className="flex items-center justify-center gap-2 text-sm font-semibold text-emerald-800">
            <CheckCircle2 className="h-5 w-5" />
            Payment successful — thank you!
          </p>
          <p className="mt-1 text-sm text-emerald-700">
            Your purchase is being applied now.{' '}
            <Link href="/account" className="font-semibold underline">
              Go to your account
            </Link>{' '}
            to see your plan and API keys.
          </p>
        </div>
      )}

      {checkoutStatus === 'cancelled' && (
        <div className="mx-auto mt-10 max-w-xl rounded-xl border border-zinc-200 bg-zinc-50 px-5 py-3 text-center text-sm text-zinc-600">
          Checkout cancelled — no charge was made. You can pick a plan whenever you&apos;re ready.
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="mx-auto mt-10 max-w-xl rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-center text-sm text-red-700"
        >
          {error}
        </div>
      )}

      {/* Subscription plans */}
      <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
        {plans.map((plan) => (
          <PricingCard
            key={plan.name}
            plan={plan}
            pending={pendingId === `plan:${plan.name}`}
            isCurrent={currentPlan !== null && currentPlan === plan.name}
            onChoose={() => {
              if (plan.name === 'starter' || plan.name === 'pro' || plan.name === 'scale') {
                void start(`plan:${plan.name}`, { kind: 'plan', plan: plan.name });
              }
            }}
          />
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
          {TOKEN_PACKS.map((pack) => {
            const pending = pendingId === `pack:${pack.id}`;
            return (
              <div key={pack.id} className="rounded-2xl border border-zinc-200 bg-white p-8 text-center">
                <h3 className="text-lg font-semibold text-zinc-900">{pack.label}</h3>
                <div className="mt-4">
                  <span className="text-4xl font-bold text-zinc-900">{pack.priceLabel}</span>
                </div>
                <p className="mt-2 text-sm text-zinc-600">{pack.tokens.toLocaleString()} tokens</p>
                <p className="mt-1 text-xs text-zinc-400">
                  ${(pack.priceUsd / pack.tokens).toFixed(3)} / token
                </p>
                <button
                  type="button"
                  disabled={pending}
                  onClick={() => void start(`pack:${pack.id}`, { kind: 'pack', packId: pack.id })}
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-zinc-300 px-6 py-3 text-sm font-semibold text-zinc-700 transition-colors hover:border-zinc-400 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {pending && <Loader2 className="h-4 w-4 animate-spin" />}
                  {pending ? 'Starting checkout…' : `Get ${pack.tokens.toLocaleString()} tokens`}
                </button>
              </div>
            );
          })}
        </div>
        <p className="mt-6 text-center text-xs text-zinc-400">
          Signed in? Checkout opens instantly. New here? You&apos;ll create a free account first.
        </p>
      </div>
    </>
  );
}
