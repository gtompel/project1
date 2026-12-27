import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FileText, FolderKanban, AlertTriangle } from 'lucide-react';
import { STUDIO_CV_PATH, STUDIO_PORTFOLIO_PATH } from '@/lib/admin/paths';
import { readDocument, listRevisions } from '@/lib/content/store';
import { ImportLocalStorage } from '@/components/studio/import-local-storage';
import { RevisionsPanel } from '@/components/studio/revisions-panel';
import {
  importContentAction,
  restoreRevisionAction,
  pruneRevisionsAction,
} from './actions';

export const dynamic = 'force-dynamic';

type Status = {
  version: number;
  updatedAt: string;
  seeded: boolean;
  error?: string;
};

async function loadStatus(kind: 'cv' | 'portfolio'): Promise<Status> {
  try {
    const { document, seeded } = await readDocument(kind);
    return { version: document.meta.version, updatedAt: document.meta.updatedAt, seeded };
  } catch (error) {
    return {
      version: 0,
      updatedAt: new Date(0).toISOString(),
      seeded: false,
      error: error instanceof Error ? error.message : 'Ошибка чтения',
    };
  }
}

async function loadRevisions(kind: 'cv' | 'portfolio') {
  try {
    return await listRevisions(kind);
  } catch {
    return [];
  }
}

export default async function StudioDashboardPage() {
  const [cvStatus, portfolioStatus, cvRevisions, portfolioRevisions] = await Promise.all([
    loadStatus('cv'),
    loadStatus('portfolio'),
    loadRevisions('cv'),
    loadRevisions('portfolio'),
  ]);

  const configError = cvStatus.error ?? portfolioStatus.error;

  const cards = [
    {
      href: STUDIO_CV_PATH,
      title: 'CV',
      icon: FileText,
      status: cvStatus,
    },
    {
      href: STUDIO_PORTFOLIO_PATH,
      title: 'Портфолио',
      icon: FolderKanban,
      status: portfolioStatus,
    },
  ];

  return (
    <div className="mx-auto max-w-5xl space-y-6 p-6">
      <h1 className="text-xl font-semibold">Обзор студии</h1>

      {configError && (
        <div className="flex items-start gap-2 rounded-lg border border-destructive/40 bg-destructive/5 p-3 text-sm text-destructive">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>
            Хранилище недоступно: {configError}. Настройте BLOB_READ_WRITE_TOKEN (см.
            docs/admin-setup.md).
          </span>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <Card key={card.href}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <Icon className="h-4 w-4" />
                  {card.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-xs text-muted-foreground">
                  {card.status.seeded
                    ? `Опубликовано · версия ${card.status.version}`
                    : 'Ещё не опубликовано (черновик по умолчанию)'}
                </p>
                <Button asChild size="sm">
                  <Link href={card.href}>Открыть редактор</Link>
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <ImportLocalStorage onImport={importContentAction} />

      <div className="grid gap-4 sm:grid-cols-2">
        <RevisionsPanel
          kind="cv"
          label="CV"
          revisions={cvRevisions}
          onRestore={restoreRevisionAction}
          onPrune={pruneRevisionsAction}
        />
        <RevisionsPanel
          kind="portfolio"
          label="Портфолио"
          revisions={portfolioRevisions}
          onRestore={restoreRevisionAction}
          onPrune={pruneRevisionsAction}
        />
      </div>
    </div>
  );
}
