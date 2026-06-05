import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

/**
 * Playground BFF proxy.
 *
 * SECURITY (FIX-0101/FIX-0102): this route forwards the internal proxy secret
 * and, for signed-in users, the session JWT to the backend. It must therefore
 * NEVER let the caller choose an arbitrary target. Requests are matched against
 * an immutable allowlist of operations keyed by exact backend path + method;
 * anything else is rejected. The outbound URL is built with `new URL()` and its
 * origin is asserted to equal the configured backend origin, so the secret/JWT
 * can only ever reach the backend.
 *
 * Browser forwarding headers are never relayed. The application cannot prove
 * that a header on the browser-to-BFF request was inserted by trusted ingress,
 * so forwarding any such claim would let callers rotate their rate-limit
 * identity. Production ingress may inject a trusted identity on the backend
 * hop once that boundary is enforced outside this route.
 */

type Validator = (body: unknown) => string | null;

interface PlaygroundOp {
  method: 'POST' | 'GET';
  /** Exact backend path (POST ops). Mutually exclusive with `match`. */
  path?: string;
  /** Pattern for dynamic paths (e.g. poll-by-id GET ops). The matched path is
   *  forwarded verbatim after the origin assertion below. */
  match?: RegExp;
  /** May the signed-in session JWT be forwarded for this op? */
  sessionAuth: boolean;
  /** May a caller-supplied API key be forwarded for this op? */
  apiKeyAuth: boolean;
  /** Body validator (POST ops). Omitted for bodyless GET polls. */
  validate?: Validator;
}

function asObject(body: unknown): Record<string, unknown> | null {
  return typeof body === 'object' && body !== null && !Array.isArray(body)
    ? (body as Record<string, unknown>)
    : null;
}

const requireUrl: Validator = (body) => {
  const obj = asObject(body);
  if (!obj) return 'Request body must be a JSON object.';
  const url = obj.url;
  if (typeof url !== 'string' || url.length === 0) return 'A "url" string is required.';
  if (url.length > 2048) return 'The "url" value is too long.';
  return null;
};

const requireEmail: Validator = (body) => {
  const obj = asObject(body);
  if (!obj) return 'Request body must be a JSON object.';
  const email = obj.email;
  if (typeof email !== 'string' || email.length === 0) return 'An "email" string is required.';
  if (email.length > 320) return 'The "email" value is too long.';
  return null;
};

// Immutable allowlist. Keyed by exact backend path; method is also asserted.
const OPERATIONS: readonly PlaygroundOp[] = [
  { method: 'POST', path: '/v1/youtube/transcript', sessionAuth: true, apiKeyAuth: true, validate: requireUrl },
  { method: 'POST', path: '/v1/youtube/transcript/public', sessionAuth: true, apiKeyAuth: false, validate: requireUrl },
  { method: 'POST', path: '/v1/youtube/transcript/public/organize', sessionAuth: true, apiKeyAuth: false, validate: requireUrl },
  { method: 'POST', path: '/v1/signup-risk/check', sessionAuth: false, apiKeyAuth: true, validate: requireEmail },
  { method: 'POST', path: '/v1/render/screenshot', sessionAuth: false, apiKeyAuth: true, validate: requireUrl },
  { method: 'POST', path: '/v1/render/pdf', sessionAuth: false, apiKeyAuth: true, validate: requireUrl },
  { method: 'POST', path: '/v1/site-audit/check', sessionAuth: false, apiKeyAuth: true, validate: requireUrl },
  // Preview sessionAuth=true so signed-in users bypass the anonymous IP rate
  // limit. The backend's hasValidSession check needs the forwarded session JWT.
  { method: 'POST', path: '/v1/site-audit/report/preview', sessionAuth: true, apiKeyAuth: false, validate: requireUrl },
  { method: 'POST', path: '/v1/site-audit/report', sessionAuth: true, apiKeyAuth: false, validate: requireUrl },
  // Poll a queued report/preview job by id. Forwarding the session JWT lets the
  // backend verify ownership of full (paid) reports; preview jobs are public.
  { method: 'GET', match: /^\/v1\/site-audit\/reports\/[A-Za-z0-9_-]{1,80}$/, sessionAuth: true, apiKeyAuth: false },
  { method: 'POST', path: '/v1/signup-risk/check/public', sessionAuth: false, apiKeyAuth: false, validate: requireEmail },
  { method: 'POST', path: '/v1/render/screenshot/public', sessionAuth: false, apiKeyAuth: false, validate: requireUrl },
  { method: 'POST', path: '/v1/site-audit/check/public', sessionAuth: false, apiKeyAuth: false, validate: requireUrl },
];

const OP_BY_PATH = new Map<string, PlaygroundOp>(
  OPERATIONS.filter((op): op is PlaygroundOp & { path: string } => typeof op.path === 'string').map((op) => [op.path, op]),
);

const REQUEST_TIMEOUT_MS = 90_000;

function errorResponse(code: string, message: string, status: number): NextResponse {
  return NextResponse.json({ error: { code, message } }, { status });
}

export async function POST(request: Request): Promise<NextResponse> {
  // 1. Parse the request envelope.
  let payload: { method?: unknown; path?: unknown; body?: unknown; apiKey?: unknown };
  try {
    payload = (await request.json()) as typeof payload;
  } catch {
    return errorResponse('invalid_request', 'Request body must be valid JSON.', 400);
  }

  // 2. Resolve and validate the operation against the allowlist. Exact-path POST
  //    ops match first; pattern ops (dynamic GET polls) are matched by method+regex.
  const path = typeof payload.path === 'string' ? payload.path : '';
  const op =
    OP_BY_PATH.get(path) ??
    OPERATIONS.find((candidate) => candidate.match !== undefined && candidate.method === payload.method && candidate.match.test(path));
  if (!op) {
    return errorResponse('unknown_operation', 'This operation is not available in the playground.', 400);
  }
  if (payload.method !== op.method) {
    return errorResponse('method_not_allowed', `This operation requires ${op.method}.`, 405);
  }
  if (op.validate) {
    const validationError = op.validate(payload.body);
    if (validationError) {
      return errorResponse('validation_error', validationError, 400);
    }
  }

  // 3. Build the target URL and assert it stays on the backend origin.
  const apiBase =
    process.env['API_INTERNAL_URL'] ??
    process.env['NEXT_PUBLIC_API_URL'] ??
    'http://localhost:3000';
  let target: URL;
  let baseOrigin: string;
  try {
    // Exact-path ops use their fixed path; pattern ops forward the (already
    // regex-validated) requested path verbatim.
    target = new URL(op.path ?? path, apiBase);
    baseOrigin = new URL(apiBase).origin;
  } catch {
    console.error('[playground-proxy] invalid API base URL configuration');
    return errorResponse('proxy_misconfigured', 'The service is temporarily unavailable.', 502);
  }
  if (target.origin !== baseOrigin) {
    console.error('[playground-proxy] origin assertion failed', { op: op.path });
    return errorResponse('proxy_misconfigured', 'The service is temporarily unavailable.', 502);
  }

  // 4. Build outbound headers. Never relay browser-supplied IP claims.
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  const internalProxySecret = process.env['INTERNAL_PROXY_SECRET'];
  if (internalProxySecret) {
    headers['X-Internal-Proxy-Secret'] = internalProxySecret;
  }

  // 5. Attach auth per the operation's policy. API key takes precedence; only
  // forward the session JWT for ops that opt in (public metered endpoints).
  const apiKey = typeof payload.apiKey === 'string' && payload.apiKey.length > 0 ? payload.apiKey : null;
  if (apiKey && op.apiKeyAuth) {
    headers['Authorization'] = `Bearer ${apiKey}`;
  } else if (op.sessionAuth) {
    const sessionToken = (await cookies()).get('session')?.value;
    if (sessionToken) {
      headers['Authorization'] = `Bearer ${sessionToken}`;
      headers['X-Authenticated-Session'] = '1';
    }
  }

  // 6. Forward with a bounded timeout.
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  let upstream: Response;
  try {
    upstream = await fetch(target, {
      method: op.method,
      headers,
      // GET polls carry no body; only POST ops forward the JSON envelope body.
      body: op.method === 'POST' ? JSON.stringify(payload.body ?? {}) : undefined,
      signal: controller.signal,
      cache: 'no-store',
    });
  } catch (err) {
    if (err instanceof Error && err.name === 'AbortError') {
      return errorResponse('upstream_timeout', 'The request took too long. Please try again.', 504);
    }
    console.error('[playground-proxy] upstream fetch failed', err);
    return errorResponse('proxy_error', 'The request could not be completed. Please try again.', 502);
  } finally {
    clearTimeout(timer);
  }

  // 7. Relay the backend's normalized JSON response. No diagnostic headers.
  let data: unknown;
  try {
    data = await upstream.json();
  } catch {
    return errorResponse('proxy_error', 'The service returned an unexpected response.', 502);
  }
  return NextResponse.json(data, { status: upstream.status });
}
