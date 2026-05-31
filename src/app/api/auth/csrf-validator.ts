import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { timingSafeEqual } from 'crypto';

export async function validateCsrf(request: Request): Promise<NextResponse | null> {
  const cookieStore = await cookies();
  const cookieToken = cookieStore.get('csrf_token')?.value ?? null;
  const headerToken = request.headers.get('x-csrf-token');

  if (!cookieToken || !headerToken || !timingSafeEqual(Buffer.from(cookieToken), Buffer.from(headerToken))) {
    return NextResponse.json(
      { error: { code: 'forbidden', message: 'CSRF token missing or invalid.' } },
      { status: 403 }
    );
  }

  return null; // valid
}
