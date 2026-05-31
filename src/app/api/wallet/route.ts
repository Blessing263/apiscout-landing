import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

// Reads the httpOnly session cookie and proxies to the API's /v1/wallet so the
// browser never sees the JWT. Returns { enabled, balance? }. While token
// enforcement is off, the API returns { enabled: false } and the UI hides the balance.
export async function GET() {
  try {
    const cookieStore = await cookies();
    const session = cookieStore.get('session');
    if (!session?.value) {
      return NextResponse.json({ enabled: false, authenticated: false }, { status: 200 });
    }

    const apiBase =
      process.env['API_INTERNAL_URL'] ??
      process.env['NEXT_PUBLIC_API_URL'] ??
      'http://localhost:18080';

    const res = await fetch(`${apiBase}/v1/wallet`, {
      headers: { Authorization: `Bearer ${session.value}` },
    });

    if (!res.ok) {
      return NextResponse.json({ enabled: false, authenticated: false }, { status: 200 });
    }

    const data = await res.json();
    return NextResponse.json({ authenticated: true, ...data });
  } catch {
    return NextResponse.json({ enabled: false, authenticated: false }, { status: 200 });
  }
}
