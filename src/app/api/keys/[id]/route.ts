import { NextResponse } from 'next/server';
import { sessionToken, apiProxy } from '@/lib/api-proxy';

// DELETE /api/keys/:id → revoke an API key. The API resolves and authorizes the
// owning org from the key id, so no org id is needed here.
export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
): Promise<NextResponse> {
  const token = await sessionToken();
  if (!token) {
    return NextResponse.json({ error: { code: 'unauthorized', message: 'Please sign in.' } }, { status: 401 });
  }

  const { id } = await params;
  const { status, body } = await apiProxy(`/v1/api-keys/${encodeURIComponent(id)}`, {
    token,
    method: 'DELETE',
    csrf: true,
  });
  return NextResponse.json(body, { status });
}
