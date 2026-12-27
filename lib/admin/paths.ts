export const STUDIO_PATH = (process.env.NEXT_PUBLIC_STUDIO_PATH || '/_studio-x7').replace(/\/+$/, '');

export const STUDIO_INTERNAL_PATH = '/studio-x7';

export const STUDIO_LOGIN_PATH = `${STUDIO_PATH}/login`;
export const STUDIO_CV_PATH = `${STUDIO_PATH}/cv`;
export const STUDIO_PORTFOLIO_PATH = `${STUDIO_PATH}/portfolio`;

export const STUDIO_INTERNAL_LOGIN_PATH = `${STUDIO_INTERNAL_PATH}/login`;

export function isStudioPublicPath(pathname: string): boolean {
  return pathname === STUDIO_PATH || pathname.startsWith(`${STUDIO_PATH}/`);
}

export function isStudioInternalPath(pathname: string): boolean {
  return pathname === STUDIO_INTERNAL_PATH || pathname.startsWith(`${STUDIO_INTERNAL_PATH}/`);
}

export function toInternalStudioPath(pathname: string): string {
  return `${STUDIO_INTERNAL_PATH}${pathname.slice(STUDIO_PATH.length)}`;
}

export const STUDIO_MATCHER = [STUDIO_PATH, `${STUDIO_PATH}/:path*`];
