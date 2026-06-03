import { cookies, headers as requestHeaders } from 'next/headers';
import { randomBytes } from 'crypto';
import { isCrossOriginStateChange } from '@three-api/shared';

// Server-side base used for Stripe success/cancel redirects. Must share an origin
// with the API's PUBLIC_BASE_URL (the API rejects checkout URLs whose origin
// differs). Override via NEXT_PUBLIC_SITE_URL in non-prod environments.
export const SITE_URL = process.env['NEXT_PUBLIC_SITE_URL'] ?? 'https://apiscout.net';

// Server-owned legal version — must match src/config/legal.ts BUNDLED_TERMS_VERSION.
// When the legal docs change, update both places atomically.
const TERMS_VERSION = '2026-06-02-2026-06-02-2026-06-02';

function apiBase(): string {
  return (
    process.env['API_INTERNAL_URL'] ??
    process.env['NEXT_PUBLIC_API_URL'] ??
    'http://localhost:18080'
  );
}

export interface CheckoutProxyResult {
  status: number;
  body: unknown;
}

/**
 * Shared logic for the landing billing checkout proxies. Reads the httpOnly
 * session cookie, resolves the caller's organization id via /v1/wallet, then
 * POSTs to a CSRF-protected billing endpoint on the API using a server-generated
 * double-submit token (cookie + header). The browser never sees the JWT.
 */
export async function proxyBillingCheckout(
  path: '/v1/billing/checkout' | '/v1/billing/tokens/checkout',
  payload: Record<string, unknown>,
): Promise<CheckoutProxyResult> {
  const session = (await cookies()).get('session');
  if (!session?.value) {
    return {
      status: 401,
      body: { error: { code: 'unauthorized', message: 'Please sign in to continue.' } },
    };
  }

  // FIX-0105: reject provably cross-origin state changes.
  if (isCrossOriginStateChange(await requestHeaders())) {
    return { status: 403, body: { error: { code: 'forbidden', message: 'Cross-origin request blocked.' } } };
  }

  const base = apiBase();
  const auth = { Authorization: `Bearer ${session.value}` };

  // Resolve the organization the session belongs to.
  const walletRes = await fetch(`${base}/v1/wallet`, { headers: auth });
  if (!walletRes.ok) {
    return {
      status: 401,
      body: { error: { code: 'unauthorized', message: 'Your session has expired. Please sign in again.' } },
    };
  }
  const wallet = (await walletRes.json().catch(() => ({}))) as { organization_id?: string };
  const organizationId = wallet.organization_id;
  if (!organizationId) {
    return {
      status: 400,
      body: { error: { code: 'no_organization', message: 'No organization found for this account.' } },
    };
  }

  // Double-submit CSRF: same value in cookie and header.
  const csrf = randomBytes(24).toString('hex');

  const res = await fetch(`${base}${path}`, {
    method: 'POST',
    headers: {
      ...auth,
      'Content-Type': 'application/json',
      'x-csrf-token': csrf,
      Cookie: `csrf_token=${csrf}`,
    },
    body: JSON.stringify({
      organization_id: organizationId,
      success_url: `${SITE_URL}/pricing?checkout=success`,
      cancel_url: `${SITE_URL}/pricing?checkout=cancelled`,
      immediate_delivery_consent: true,
      terms_version: TERMS_VERSION,
      ...payload,
    }),
  });

  const body = await res.json().catch(() => ({}));
  return { status: res.status, body };
}
