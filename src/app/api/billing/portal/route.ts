import { NextResponse } from 'next/server';
import { sessionToken, resolveOrgId, apiProxy, SITE_URL } from '@/lib/api-proxy';

// Opens the Stripe Billing Portal so a customer can change/cancel their plan and
// update their card. Logged-in only. Returns the API's { portal_url } to redirect.
export async function POST(): Promise<NextResponse> {
  const token = await sessionToken();
  if (!token) {
    return NextResponse.json(
      { error: { code: 'unauthorized', message: 'Please sign in to manage billing.' } },
      { status: 401 },
    );
  }

  const organizationId = await resolveOrgId(token);
  if (!organizationId) {
    return NextResponse.json(
      { error: { code: 'unauthorized', message: 'Your session has expired. Please sign in again.' } },
      { status: 401 },
    );
  }

  const { status, body } = await apiProxy('/v1/billing/portal', {
    token,
    method: 'POST',
    csrf: true,
    body: { organization_id: organizationId, return_url: `${SITE_URL}/account` },
  });
  return NextResponse.json(body, { status });
}
