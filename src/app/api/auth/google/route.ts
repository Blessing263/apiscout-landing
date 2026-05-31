import { NextResponse } from 'next/server';
import { googleAuth } from '@three-api/shared';
import { validateCsrf } from '../csrf-validator';

export async function POST(request: Request) {
  const csrfError = await validateCsrf(request);
  if (csrfError) return csrfError;

  try {
    const body = await request.json();
    const data = await googleAuth(body);

    const response = NextResponse.json({
      user: data.user,
      organizations: data.organizations,
      is_new_user: data.is_new_user,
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
    if (err instanceof Error && err.message.includes('401')) {
      return NextResponse.json(
        { error: { code: 'unauthorized', message: 'Invalid Google token.' } },
        { status: 401 }
      );
    }
    return NextResponse.json(
      { error: { code: 'internal_error', message: 'Google authentication failed.' } },
      { status: 500 }
    );
  }
}
