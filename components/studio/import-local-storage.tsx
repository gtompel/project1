'use client';

import React, { useState, useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Download, Loader2, Upload } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import type { ActionResult } from '@/app/studio-x7/(protected)/actions';

type Kind = 'cv' | 'portfolio';

type Props = {
  onImport: (kind: Kind, rawJson: string) => Promise<ActionResult>;
};

const STORAGE_KEYS: Record<Kind, string> = {
  cv: 'portfolio-cv-data',
  portfolio: 'portfolio-dev-content',
};

const KIND_LABELS: Record<Kind, string> = {
  cv: 'CV',
  portfolio: 'Портфолио',
};

export function ImportLocalStorage({ onImport }: Props) {
  const [kind, setKind] = useState<Kind>('cv');
  const [manual, setManual] = useState('');
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const runImport = (rawJson: string, source: 'localStorage' | 'manual') => {
    if (!rawJson.trim()) {
      toast({ title: 'Нет данных для импорта', variant: 'destructive' });
      return;
    }
    startTransition(async () => {
      const result = await onImport(kind, rawJson);
      if (result.ok) {
        toast({ title: `${KIND_LABELS[kind]} импортирован`, description: `Источник: ${source}` });
        if (source === 'manual') setManual('');
      } else {
        toast({ title: 'Не удалось импортировать', description: result.error, variant: 'destructive' });
      }
    });
  };

  const importFromLocalStorage = () => {
    if (typeof window === 'undefined') return;
    const raw = window.localStorage.getItem(STORAGE_KEYS[kind]);
    if (!raw) {
      toast({
        title: 'В localStorage ничего нет',
        description: `Ключ ${STORAGE_KEYS[kind]} не найден`,
        variant: 'destructive',
      });
      return;
    }
    runImport(raw, 'localStorage');
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Разовая миграция данных</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-xs text-muted-foreground">
          Перенесите текущие данные из localStorage браузера в серверное хранилище. Выберите тип,
          затем импортируйте из localStorage или вставьте JSON вручную.
        </p>
        <div className="flex flex-wrap gap-2">
          {(Object.keys(KIND_LABELS) as Kind[]).map((item) => (
            <Button
              key={item}
              type="button"
              variant={kind === item ? 'default' : 'outline'}
              size="sm"
              onClick={() => setKind(item)}
            >
              {KIND_LABELS[item]}
            </Button>
          ))}
        </div>
        <Button type="button" onClick={importFromLocalStorage} disabled={isPending} size="sm">
          {isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />}
          Импорт {KIND_LABELS[kind]} из localStorage
        </Button>
        <div className="space-y-2">
          <Label htmlFor="manual-json">Или вставьте JSON вручную</Label>
          <Textarea
            id="manual-json"
            value={manual}
            onChange={(event) => setManual(event.target.value)}
            placeholder='{"personal": { ... }}'
            className="min-h-24 font-mono text-xs"
          />
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={isPending || !manual.trim()}
            onClick={() => runImport(manual, 'manual')}
          >
            <Upload className="h-4 w-4" />
            Импорт из JSON
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
