import { LoginForm } from '@/components/studio/login-form';
import { STUDIO_PATH } from '@/lib/admin/paths';

export const dynamic = 'force-dynamic';

export default function StudioLoginPage() {
  return <LoginForm redirectTo={STUDIO_PATH} />;
}
