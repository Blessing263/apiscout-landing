import { NextResponse } from 'next/server';
import { proxyBillingCheckout } from '@/lib/billing-proxy';

// Starts a Stripe Checkout session for a one-time token pack. Logged-in only.
// Returns the API's { checkout_url } (or an error body) for client redirect.
export async function POST(request: Request): Promise<NextResponse> {
  let packId: unknown;
  try {
    ({ pack_id: packId } = (await request.json()) as { pack_id?: unknown });
  } catch {
    return NextResponse.json(
      { error: { code: 'invalid_request', message: 'Malformed request body.' } },
      { status: 400 },
    );
  }

  if (packId !== 'small' && packId !== 'medium' && packId !== 'large') {
    return NextResponse.json(
      { error: { code: 'invalid_request', message: 'Unknown token pack.' } },
      { status: 400 },
    );
  }

  const { status, body } = await proxyBillingCheckout('/v1/billing/tokens/checkout', {
    pack_id: packId,
  });
  return NextResponse.json(body, { status });
}
