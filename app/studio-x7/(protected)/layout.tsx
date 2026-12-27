import { requireAdminOrNotFound } from '@/lib/admin/session';
import { StudioNav } from '@/components/studio/studio-nav';

export const dynamic = 'force-dynamic';

export default async function StudioProtectedLayout({ children }: { children: React.ReactNode }) {
  const session = await requireAdminOrNotFound();

  return (
    <div className="min-h-screen bg-background">
      <StudioNav email={session.user?.email} />
      <main>{children}</main>
    </div>
  );
}
