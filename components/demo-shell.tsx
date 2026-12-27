import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export function DemoShell({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen">
      <div className="sticky top-0 z-[80] border-b border-black/10 bg-white/90 text-slate-900 backdrop-blur">
        <div className="mx-auto flex h-12 max-w-7xl items-center justify-between px-4">
          <Link
            href="/#projects"
            className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium hover:text-blue-700"
          >
            <ArrowLeft className="h-4 w-4" />
            Портфолио
          </Link>
          <span className="text-sm text-slate-600">{title}</span>
        </div>
      </div>
      {children}
    </div>
  );
}
