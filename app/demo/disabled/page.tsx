import Link from 'next/link';
import { DEMO_MODULES } from '@/lib/demo-modules';

export default async function DisabledDemoPage({
  searchParams,
}: {
  searchParams: Promise<{ module?: string }>;
}) {
  const params = await searchParams;
  const moduleInfo = DEMO_MODULES.find((item) => item.id === params.module);

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-lg flex-col items-center justify-center gap-4 px-4 text-center">
      <h1 className="text-2xl font-semibold">Демо-модуль выключен</h1>
      <p className="text-muted-foreground">
        {moduleInfo
          ? `${moduleInfo.title} сейчас отключён в режиме разработки.`
          : 'Этот демо-модуль сейчас отключён в режиме разработки.'}
      </p>
      <Link
        href="/#projects"
        className="inline-flex min-h-[44px] items-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground"
      >
        Вернуться в портфолио
      </Link>
    </div>
  );
}
