'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { signOut } from 'next-auth/react';
import { Button } from '@/components/ui/button';
import { LayoutDashboard, FileText, FolderKanban, LogOut } from 'lucide-react';
import { STUDIO_PATH } from '@/lib/admin/paths';

const LINKS = [
  { href: STUDIO_PATH, label: 'Обзор', icon: LayoutDashboard },
  { href: `${STUDIO_PATH}/cv`, label: 'CV', icon: FileText },
  { href: `${STUDIO_PATH}/portfolio`, label: 'Портфолио', icon: FolderKanban },
];

export function StudioNav({ email }: { email?: string | null }) {
  const pathname = usePathname();

  return (
    <header className="border-b">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-6 py-3">
        <div className="flex items-center gap-1">
          {LINKS.map((link) => {
            const Icon = link.icon;
            const active = pathname === link.href;
            return (
              <Button
                key={link.href}
                asChild
                variant={active ? 'secondary' : 'ghost'}
                size="sm"
              >
                <Link href={link.href}>
                  <Icon className="h-4 w-4" />
                  {link.label}
                </Link>
              </Button>
            );
          })}
        </div>
        <div className="flex items-center gap-3">
          {email && <span className="text-xs text-muted-foreground">{email}</span>}
          <Button
            variant="outline"
            size="sm"
            onClick={() => signOut({ callbackUrl: `${STUDIO_PATH}/login` })}
          >
            <LogOut className="h-4 w-4" />
            Выйти
          </Button>
        </div>
      </div>
    </header>
  );
}
