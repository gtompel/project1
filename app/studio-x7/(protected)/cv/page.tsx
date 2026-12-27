import { cvData, type CVData } from '@/lib/cv-data';
import { readDocument } from '@/lib/content/store';
import { CvStudioEditor } from '@/components/studio/cv-studio-editor';
import { saveCvAction } from '../actions';

export const dynamic = 'force-dynamic';

export default async function CvStudioPage() {
  let data: CVData = cvData;
  let version = 0;

  try {
    const { document } = await readDocument('cv');
    data = document.data;
    version = document.meta.version;
  } catch {
    // Хранилище недоступно — работаем с дефолтом, ошибку покажет дашборд.
  }

  return <CvStudioEditor initialData={data} version={version} onSave={saveCvAction} />;
}
