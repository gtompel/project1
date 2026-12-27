import { AuthProvider } from '@gto/components/auth/auth-provider';
import { DemoShell } from '@/components/demo-shell';
import { Toaster } from 'sonner';
import '@gto/demo.css';

export default function GtoDemoLayout({ children }: { children: React.ReactNode }) {
  return (
    <DemoShell title="Протоколы ГТО">
      <div className="demo-gto bg-background text-foreground">
        <AuthProvider>
          {children}
          <Toaster position="top-right" richColors closeButton />
        </AuthProvider>
      </div>
    </DemoShell>
  );
}
