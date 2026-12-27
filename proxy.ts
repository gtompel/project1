import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { getToken } from 'next-auth/jwt';
import { DEMO_MODULES_COOKIE, parseDemoModules } from '@/lib/demo-modules';
import {
  isStudioPublicPath,
  isStudioInternalPath,
  toInternalStudioPath,
  STUDIO_INTERNAL_LOGIN_PATH,
} from '@/lib/admin/paths';

const ADMIN_ROLE = 'admin';

function getModuleId(pathname: string) {
  if (pathname.startsWith('/demo/hr') || pathname.startsWith('/api/demo/hr')) return 'hr';
  if (pathname.startsWith('/demo/gto') || pathname.startsWith('/api/demo/gto')) return 'gto';
  if (pathname.startsWith('/demo/fitportal') || pathname.startsWith('/api/demo/fitportal')) {
    return 'fitportal';
  }
  return null;
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;


  if (isStudioPublicPath(pathname)) {
    const internal = toInternalStudioPath(pathname);


    if (internal !== STUDIO_INTERNAL_LOGIN_PATH) {
      const token = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET });
      if (!token || token.role !== ADMIN_ROLE) {
        return new NextResponse('Not Found', { status: 404 });
      }
    }

    const url = request.nextUrl.clone();
    url.pathname = internal;
    return NextResponse.rewrite(url);
  }


  if (isStudioInternalPath(pathname)) {
    return new NextResponse('Not Found', { status: 404 });
  }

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

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/_studio-x7',
    '/_studio-x7/:path*',
    '/studio-x7',
    '/studio-x7/:path*',
    '/demo/:path*',
    '/api/demo/:path*',
  ],
};
