import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { DEMO_MODULES_COOKIE, parseDemoModules } from '@/lib/demo-modules';

function getModuleId(pathname: string) {
  if (pathname.startsWith('/demo/hr') || pathname.startsWith('/api/demo/hr')) return 'hr';
  if (pathname.startsWith('/demo/gto') || pathname.startsWith('/api/demo/gto')) return 'gto';
  if (pathname.startsWith('/demo/fitportal') || pathname.startsWith('/api/demo/fitportal')) {
    return 'fitportal';
  }
  return null;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const moduleId = getModuleId(pathname);

  if (!moduleId || process.env.NODE_ENV !== 'development') {
    return NextResponse.next();
  }

  const cookie = request.cookies.get(DEMO_MODULES_COOKIE)?.value;
  const modules = parseDemoModules(cookie ? decodeURIComponent(cookie) : null);

  if (!modules[moduleId]) {
    const url = request.nextUrl.clone();
    url.pathname = '/demo/disabled';
    url.searchParams.set('module', moduleId);
    return NextResponse.redirect(url);
  }

  // Доступ к /demo/gto/admin контролируется на клиенте (ProtectedRoute),
  // потому что гостевой вход хранится в localStorage и не виден серверу.

  return NextResponse.next();
}

export const config = {
  matcher: ['/demo/:path*', '/api/demo/:path*'],
};
