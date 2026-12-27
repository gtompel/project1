'use client';

import { useState, useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { History, Loader2, RotateCcw, Trash2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import type { ActionResult } from '@/app/studio-x7/(protected)/actions';

export type RevisionItem = {
  url: string;
  uploadedAt: string | Date;
  size: number;
};

type Props = {
  kind: 'cv' | 'portfolio';
  label: string;
  revisions: RevisionItem[];
  onRestore: (kind: 'cv' | 'portfolio', url: string) => Promise<ActionResult>;
  onPrune: (kind: 'cv' | 'portfolio') => Promise<ActionResult>;
};

function formatDate(value: string | Date): string {
  const date = typeof value === 'string' ? new Date(value) : value;
  return date.toLocaleString('ru-RU');
}

export function RevisionsPanel({ kind, label, revisions, onRestore, onPrune }: Props) {
  const [isPending, startTransition] = useTransition();
  const [items, setItems] = useState(revisions);
  const { toast } = useToast();

  const restore = (url: string) => {
    startTransition(async () => {
      const result = await onRestore(kind, url);
      if (result.ok) {
        toast({ title: `${label}: версия восстановлена` });
        setItems((prev) => prev.filter((item) => item.url !== url));
      } else {
        toast({ title: 'Не удалось восстановить', description: result.error, variant: 'destructive' });
      }
    });
  };

  const prune = () => {
    startTransition(async () => {
      const result = await onPrune(kind);
      if (result.ok) {
        toast({ title: `${label}: старые ревизии удалены` });
        setItems((prev) => prev.slice(0, 20));
      } else {
        toast({ title: 'Не удалось очистить', description: result.error, variant: 'destructive' });
      }
    });
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between gap-2">
        <CardTitle className="flex items-center gap-2 text-base">
          <History className="h-4 w-4" />
          {label}: ревизии ({items.length})
        </CardTitle>
        {items.length > 0 && (
          <Button variant="outline" size="sm" onClick={prune} disabled={isPending}>
            <Trash2 className="h-3.5 w-3.5" />
            Очистить старые
          </Button>
        )}
      </CardHeader>
      <CardContent>
        {items.length === 0 ? (
          <p className="text-xs text-muted-foreground">Ревизий пока нет.</p>
        ) : (
          <ul className="space-y-2">
            {items.map((item) => (
              <li key={item.url} className="flex items-center justify-between gap-2 text-xs">
                <span className="text-muted-foreground">
                  {formatDate(item.uploadedAt)} · {(item.size / 1024).toFixed(1)} КБ
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => restore(item.url)}
                  disabled={isPending}
                >
                  {isPending ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <RotateCcw className="h-3.5 w-3.5" />
                  )}
                  Восстановить
                </Button>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
