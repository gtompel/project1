import type { PortfolioOverrides } from '@/lib/portfolio-content';
import { readDocument } from '@/lib/content/store';
import { PortfolioStudioEditor } from '@/components/studio/portfolio-studio-editor';
import { savePortfolioAction } from '../actions';

export const dynamic = 'force-dynamic';

export default async function PortfolioStudioPage() {
  let data: PortfolioOverrides = {};
  let version = 0;

  try {
    const { document } = await readDocument('portfolio');
    data = document.data;
    version = document.meta.version;
  } catch {
    // Хранилище недоступно — работаем с дефолтом, ошибку покажет дашборд.
  }

  return <PortfolioStudioEditor initialData={data} version={version} onSave={savePortfolioAction} />;
}
