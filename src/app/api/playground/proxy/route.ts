import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

function pickClientIp(req: Request): string {
  const cf = req.headers.get('cf-connecting-ip');
  if (cf) return cf.trim();

  const xff = req.headers.get('x-forwarded-for');
  if (xff) {
    const first = xff.split(',')[0]?.trim();
    if (first) return first;
  }

  const real = req.headers.get('x-real-ip');
  if (real) return real.trim();

  return '0.0.0.0';
}

export async function POST(request: Request) {
  try {
    const { method, path, body, apiKey } = await request.json();

    const apiBase =
      process.env['API_INTERNAL_URL'] ??
      process.env['NEXT_PUBLIC_API_URL'] ??
      'http://localhost:3000';
    const url = `${apiBase}${path}`;

    const clientIp = pickClientIp(request);

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      'X-Forwarded-For': clientIp,
      'X-Real-IP': clientIp,
      'CF-Connecting-IP': clientIp,
    };
    const internalProxySecret = process.env['INTERNAL_PROXY_SECRET'];
    if (internalProxySecret) {
      headers['X-Internal-Proxy-Secret'] = internalProxySecret;
    }

    // If user is signed in, forward their session token so the API can count
    // usage against their account quota instead of the anonymous IP limit.
    const cookieStore = await cookies();
    const sessionToken = cookieStore.get('session')?.value;
    if (sessionToken && !apiKey) {
      headers['Authorization'] = `Bearer ${sessionToken}`;
      // Also tell the public endpoint this is from an authenticated user
      headers['X-Authenticated-Session'] = '1';
    }

    if (apiKey) {
      headers['Authorization'] = `Bearer ${apiKey}`;
    }

    const res = await fetch(url, {
      method,
      headers,
      body: method === 'GET' ? undefined : JSON.stringify(body),
    });

    const data = await res.json();
    return NextResponse.json(data, {
      status: res.status,
      headers: {
        'X-Auth-Session': sessionToken ? 'present' : 'missing',
      },
    });
  } catch (err) {
    return NextResponse.json(
      { error: { code: 'proxy_error', message: String(err) } },
      {
        status: 502,
        headers: { 'X-Auth-Session': 'error' },
      }
    );
  }
}
