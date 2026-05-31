import { NextResponse } from 'next/server';
import { sessionToken, resolveOrgId, apiProxy } from '@/lib/api-proxy';

// GET  /api/keys        → list the org's API keys
// POST /api/keys        → create a key { name, mode } and return the one-time secret
// Both resolve the org from the session server-side so the browser never sends
// an org id or the JWT.

export async function GET(): Promise<NextResponse> {
  const token = await sessionToken();
  if (!token) {
    return NextResponse.json({ error: { code: 'unauthorized', message: 'Please sign in.' } }, { status: 401 });
  }
  const organizationId = await resolveOrgId(token);
  if (!organizationId) {
    return NextResponse.json({ error: { code: 'unauthorized', message: 'Session expired.' } }, { status: 401 });
  }

  const { status, body } = await apiProxy(
    `/v1/api-keys?organization_id=${encodeURIComponent(organizationId)}`,
    { token },
  );
  return NextResponse.json(body, { status });
}

export async function POST(request: Request): Promise<NextResponse> {
  const token = await sessionToken();
  if (!token) {
    return NextResponse.json({ error: { code: 'unauthorized', message: 'Please sign in.' } }, { status: 401 });
  }

  let name: unknown;
  let mode: unknown;
  try {
    ({ name, mode } = (await request.json()) as { name?: unknown; mode?: unknown });
  } catch {
    return NextResponse.json({ error: { code: 'invalid_request', message: 'Malformed request body.' } }, { status: 400 });
  }

  if (typeof name !== 'string' || name.trim().length === 0 || name.length > 100) {
    return NextResponse.json(
      { error: { code: 'invalid_request', message: 'A key name (1–100 characters) is required.' } },
      { status: 400 },
    );
  }
  const keyMode = mode === 'test' ? 'test' : 'live';

  const organizationId = await resolveOrgId(token);
  if (!organizationId) {
    return NextResponse.json({ error: { code: 'unauthorized', message: 'Session expired.' } }, { status: 401 });
  }

  const { status, body } = await apiProxy('/v1/api-keys', {
    token,
    method: 'POST',
    csrf: true,
    body: { organization_id: organizationId, name: name.trim(), mode: keyMode },
  });
  return NextResponse.json(body, { status });
}
