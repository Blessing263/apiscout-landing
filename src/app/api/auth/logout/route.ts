import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

export async function GET() {
  const cookieStore = await cookies();
  const session = cookieStore.get('session');
  const apiUrl = process.env['NEXT_PUBLIC_API_URL'] ?? 'http://localhost:18080';

  if (session?.value) {
    try {
      await fetch(`${apiUrl}/v1/auth/logout`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${session.value}` },
      });
    } catch { /* best-effort */ }
  }

  const response = NextResponse.redirect(new URL('/', process.env['NEXT_PUBLIC_SITE_URL'] ?? 'https://apiscout.net'), 302);
  response.cookies.set('session', '', {
    httpOnly: true,
    secure: true,
    sameSite: 'lax',
    maxAge: 0,
    path: '/',
  });
  return response;
}

export async function POST() {
  const cookieStore = await cookies();
  const session = cookieStore.get('session');
  const apiUrl = process.env['NEXT_PUBLIC_API_URL'] ?? 'http://localhost:18080';

  if (session?.value) {
    try {
      await fetch(`${apiUrl}/v1/auth/logout`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${session.value}` },
      });
    } catch { /* best-effort */ }
  }

  const response = NextResponse.json({ success: true });
  response.cookies.set('session', '', {
    httpOnly: true,
    secure: true,
    sameSite: 'lax',
    maxAge: 0,
    path: '/',
  });
  return response;
}
