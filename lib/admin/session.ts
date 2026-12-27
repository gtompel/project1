import { getServerSession } from 'next-auth';
import type { Session } from 'next-auth';
import { notFound } from 'next/navigation';
import { adminAuthOptions, ADMIN_ROLE } from '@/lib/admin/auth';


export async function getAdminSession(): Promise<Session | null> {
  const session = await getServerSession(adminAuthOptions);
  if (!session?.user || session.user.role !== ADMIN_ROLE) {
    return null;
  }
  return session;
}


export async function requireAdminOrNotFound(): Promise<Session> {
  const session = await getAdminSession();
  if (!session) {
    notFound();
  }
  return session;
}


export async function requireAdmin(): Promise<Session> {
  const session = await getAdminSession();
  if (!session) {
    throw new Error('UNAUTHORIZED');
  }
  return session;
}
