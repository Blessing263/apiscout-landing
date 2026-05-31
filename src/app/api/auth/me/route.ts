import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

export async function GET() {
  try {
    const cookieStore = await cookies();
    const sessionCookie = cookieStore.get('session');

    if (!sessionCookie?.value) {
      return NextResponse.json({ authenticated: false }, { status: 401 });
    }

    const apiUrl = process.env['NEXT_PUBLIC_API_URL'] ?? 'http://localhost:18080';

    const res = await fetch(`${apiUrl}/v1/auth/me`, {
      headers: { Authorization: `Bearer ${sessionCookie.value}` },
    });

    if (!res.ok) {
      return NextResponse.json({ authenticated: false }, { status: 401 });
    }

    const data = await res.json();
    return NextResponse.json({ authenticated: true, user: data.user });
  } catch {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }
}
