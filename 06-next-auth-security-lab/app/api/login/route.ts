import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const body = (await request.json()) as { role?: 'user' | 'admin' };
  const role = body.role === 'admin' ? 'admin' : 'user';

  const response = NextResponse.json({ ok: true, role });
  response.cookies.set('session_role', role, {
    httpOnly: true,
    secure: false,
    sameSite: 'strict',
    path: '/',
    maxAge: 60 * 60
  });

  return response;
}
