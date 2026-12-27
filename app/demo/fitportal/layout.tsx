import AuthProvider from '@fit/providers/auth-provider';
import Header from '@fit/components/header';
import Footer from '@fit/components/footer';
import { Toaster } from 'sonner';
import { DemoShell } from '@/components/demo-shell';
import '@fit/demo.css';

export default function FitPortalDemoLayout({ children }: { children: React.ReactNode }) {
  return (
    <DemoShell title="FitPortal">
      <div className="demo-fitportal bg-background text-foreground">
        <AuthProvider>
          <div className="relative flex min-h-[calc(100vh-3rem)] flex-col">
            <Header />
            <main className="flex-1 text-base leading-snug">{children}</main>
            <Footer />
          </div>
          <Toaster />
        </AuthProvider>
      </div>
    </DemoShell>
  );
}
