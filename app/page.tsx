import type { PortfolioOverrides } from '@/lib/portfolio-content';
import { readDocument } from '@/lib/content/store';
import { PortfolioPageClient } from './portfolio-page-client';

// Контент читается с сервера при каждом запросе: правки из студии видны сразу
export const dynamic = 'force-dynamic';

async function loadPortfolioOverrides(): Promise<PortfolioOverrides> {
  try {
    const { document } = await readDocument('portfolio');
    return document.data;
  } catch {
    // Хранилище недоступно (нет токена Blob или ошибка сети) — показываем контент по умолчанию
    return {};
  }
}

export default async function HomePage() {
  const overrides = await loadPortfolioOverrides();
  return <PortfolioPageClient initialOverrides={overrides} />;
}
