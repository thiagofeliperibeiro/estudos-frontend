import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const protectedRoutes = ['/dashboard', '/admin'];

export function middleware(request: NextRequest) {
  // Primeira linha de defesa: bloquear acesso sem sessao antes de chegar na pagina.
  const isProtected = protectedRoutes.some((route) => request.nextUrl.pathname.startsWith(route));

  if (!isProtected) {
    return NextResponse.next();
  }

  const role = request.cookies.get('session_role')?.value;

  if (!role) {
    // Nao autenticado: redireciona para login.
    return NextResponse.redirect(new URL('/login', request.url));
  }

  if (request.nextUrl.pathname.startsWith('/admin') && role !== 'admin') {
    // Autenticado, mas sem permissao para a area admin.
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*', '/admin/:path*']
};
