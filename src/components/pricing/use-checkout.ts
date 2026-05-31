'use client';

import { useState } from 'react';

type Target =
  | { kind: 'plan'; plan: 'starter' | 'pro' | 'scale' }
  | { kind: 'pack'; packId: 'small' | 'medium' | 'large' };

interface CheckoutState {
  pendingId: string | null;
  error: string | null;
  start: (id: string, target: Target) => Promise<void>;
}

function endpointFor(target: Target): { url: string; body: Record<string, unknown> } {
  if (target.kind === 'plan') {
    return { url: '/api/billing/checkout', body: { plan: target.plan } };
  }
  return { url: '/api/billing/tokens/checkout', body: { pack_id: target.packId } };
}

/**
 * Auth-aware checkout starter for the pricing page. On click it checks the
 * session: signed-out visitors are sent to /signup; signed-in users get a
 * Stripe Checkout session and are redirected to it. `pendingId` tracks which
 * card is mid-request so callers can show a spinner on just that button.
 */
export function useCheckout(): CheckoutState {
  const [pendingId, setPendingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function start(id: string, target: Target): Promise<void> {
    setError(null);
    setPendingId(id);
    try {
      const me = await fetch('/api/auth/me', { credentials: 'include' })
        .then((r) => (r.ok ? r.json() : { authenticated: false }))
        .catch(() => ({ authenticated: false }));

      if (!me?.authenticated) {
        window.location.href = '/signup?next=/pricing';
        return;
      }

      const { url, body } = endpointFor(target);
      const res = await fetch(url, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const data = (await res.json().catch(() => ({}))) as {
        checkout_url?: string;
        error?: { message?: string };
      };

      if (res.ok && data.checkout_url) {
        window.location.href = data.checkout_url;
        return;
      }

      setError(data.error?.message ?? 'Could not start checkout. Please try again.');
      setPendingId(null);
    } catch {
      setError('Could not start checkout. Please check your connection and try again.');
      setPendingId(null);
    }
  }

  return { pendingId, error, start };
}
