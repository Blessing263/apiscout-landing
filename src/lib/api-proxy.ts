import { cookies, headers as requestHeaders } from 'next/headers';
import { randomBytes } from 'crypto';
import { isCrossOriginStateChange } from '@three-api/shared';

// Origin used for Stripe return/redirect URLs. Must share an origin with the
// API's PUBLIC_BASE_URL or the API rejects the redirect. Override in non-prod.
export const SITE_URL = process.env['NEXT_PUBLIC_SITE_URL'] ?? 'https://apiscout.net';

export function apiBase(): string {
  return (
    process.env['API_INTERNAL_URL'] ??
    process.env['NEXT_PUBLIC_API_URL'] ??
    'http://localhost:18080'
  );
}

/** Read the httpOnly session JWT set at login/signup. */
export async function sessionToken(): Promise<string | null> {
  return (await cookies()).get('session')?.value ?? null;
}

/**
 * Resolve the organization the session belongs to via /v1/wallet (which returns
 * organization_id whether or not token enforcement is live). Returns null if the
 * session is invalid/expired or the user has no organization.
 */
export async function resolveOrgId(token: string): Promise<string | null> {
  const res = await fetch(`${apiBase()}/v1/wallet`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) return null;
  const wallet = (await res.json().catch(() => ({}))) as { organization_id?: string };
  return wallet.organization_id ?? null;
}

export interface ProxyResult {
  status: number;
  body: unknown;
}

interface ProxyOptions {
  token: string;
  method?: 'GET' | 'POST' | 'DELETE' | 'PATCH' | 'PUT';
  body?: unknown;
  /** Attach a double-submit CSRF token (required for state-changing /v1 routes). */
  csrf?: boolean;
}

/**
 * Authenticated server-to-API proxy. Exchanges the session JWT for a Bearer
 * call, optionally attaching a matching CSRF cookie+header pair so the API's
 * double-submit check passes. The JWT never leaves the server.
 */
export async function apiProxy(path: string, opts: ProxyOptions): Promise<ProxyResult> {
  const { token, method = 'GET', body, csrf = false } = opts;

  // FIX-0105: reject provably cross-origin state changes (defense-in-depth on
  // top of the double-submit CSRF token).
  if (method !== 'GET' && isCrossOriginStateChange(await requestHeaders())) {
    return { status: 403, body: { error: { code: 'forbidden', message: 'Cross-origin request blocked.' } } };
  }

  const headers: Record<string, string> = { Authorization: `Bearer ${token}` };

  let payload: string | undefined;
  if (body !== undefined) {
    headers['Content-Type'] = 'application/json';
    payload = JSON.stringify(body);
  }
  if (csrf) {
    const csrfToken = randomBytes(24).toString('hex');
    headers['x-csrf-token'] = csrfToken;
    headers['Cookie'] = `csrf_token=${csrfToken}`;
  }

  const res = await fetch(`${apiBase()}${path}`, { method, headers, body: payload });
  const data = await res.json().catch(() => ({}));
  return { status: res.status, body: data };
}
