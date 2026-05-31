import { NextResponse } from 'next/server';
import { signup } from '@three-api/shared';
import { validateCsrf } from '../csrf-validator';

export async function POST(request: Request) {
  const csrfError = await validateCsrf(request);
  if (csrfError) return csrfError;

  try {
    const body = await request.json();
    const data = await signup(body);

    const response = NextResponse.json({
      user: data.user,
      organization: data.organization,
    });

    response.cookies.set('session', data.token, {
      httpOnly: true,
      secure: true,
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7,
      path: '/',
    });

    return response;
  } catch (err: unknown) {
    if (err instanceof Error && err.message.includes('409')) {
      return NextResponse.json(
        { error: { code: 'conflict', message: 'An account with this email already exists.' } },
        { status: 409 }
      );
    }
    return NextResponse.json(
      { error: { code: 'internal_error', message: 'Signup failed.' } },
      { status: 500 }
    );
  }
}
