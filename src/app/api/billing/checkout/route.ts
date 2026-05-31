import { NextResponse } from 'next/server';
import { proxyBillingCheckout } from '@/lib/billing-proxy';

// Starts a Stripe Checkout session for a recurring plan. Logged-in only; the
// session cookie is exchanged for a Bearer token server-side. Returns the
// API's { checkout_url } (or an error body) so the client can redirect.
export async function POST(request: Request): Promise<NextResponse> {
  let plan: unknown;
  try {
    ({ plan } = (await request.json()) as { plan?: unknown });
  } catch {
    return NextResponse.json(
      { error: { code: 'invalid_request', message: 'Malformed request body.' } },
      { status: 400 },
    );
  }

  if (plan !== 'starter' && plan !== 'pro' && plan !== 'scale') {
    return NextResponse.json(
      { error: { code: 'invalid_request', message: 'Unknown plan.' } },
      { status: 400 },
    );
  }

  const { status, body } = await proxyBillingCheckout('/v1/billing/checkout', { plan });
  return NextResponse.json(body, { status });
}
