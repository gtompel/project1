import { AuthProvider } from '@hr/lib/auth-context';
import { Sidebar } from '@hr/components/layout/sidebar';
import { Header } from '@hr/components/layout/header';
import Footer from '@hr/components/layout/footer';
import { MainWrapper } from '@hr/components/layout/main-wrapper';
import { DemoShell } from '@/components/demo-shell';
import '@hr/demo.css';

export default function HrDemoLayout({ children }: { children: React.ReactNode }) {
  return (
    <DemoShell title="HR Система">
      <div className="demo-hr overflow-x-hidden bg-background text-foreground">
        <AuthProvider>
          <div className="flex min-h-[calc(100vh-3rem)]">
            <Sidebar />
            <div className="flex min-w-0 flex-1 flex-col">
              <Header />
              <MainWrapper>{children}</MainWrapper>
              <Footer />
            </div>
          </div>
        </AuthProvider>
      </div>
    </DemoShell>
  );
}
