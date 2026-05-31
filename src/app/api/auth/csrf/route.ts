import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { randomBytes } from 'crypto';

function generateToken(): string {
  return randomBytes(32).toString('hex');
}

export async function GET() {
  const cookieStore = await cookies();
  const existing = cookieStore.get('csrf_token');

  // Reuse existing valid token
  if (existing?.value) {
    return NextResponse.json({ token: existing.value });
  }

  const token = generateToken();
  const response = NextResponse.json({ token });
  response.cookies.set('csrf_token', token, {
    httpOnly: false,
    secure: true,
    sameSite: 'strict',
    maxAge: 60 * 60 * 24,
    path: '/',
  });
  return response;
}
