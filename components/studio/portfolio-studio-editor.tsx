'use client';

import React, { useRef, useState, useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Download, Loader2, RotateCcw, Save, Upload } from 'lucide-react';
import { type PortfolioOverrides } from '@/lib/portfolio-content';
import { TabGeneral } from '@/components/portfolio-editor/tab-general';
import { TabSummary } from '@/components/portfolio-editor/tab-summary';
import { TabAbout } from '@/components/portfolio-editor/tab-about';
import { TabSkills } from '@/components/portfolio-editor/tab-skills';
import { TabExperience } from '@/components/portfolio-editor/tab-experience';
import { TabProjects } from '@/components/portfolio-editor/tab-projects';
import { TabTestimonials } from '@/components/portfolio-editor/tab-testimonials';
import { TabContact } from '@/components/portfolio-editor/tab-contact';
import { useToast } from '@/hooks/use-toast';
import type { ActionResult } from '@/app/studio-x7/(protected)/actions';

type Props = {
  initialData: PortfolioOverrides;
  version: number;
  onSave: (data: PortfolioOverrides) => Promise<ActionResult>;
};

const TABS = [
  { value: 'general', label: 'Шапка и секции' },
  { value: 'summary', label: 'Показатели' },
  { value: 'about', label: 'Обо мне' },
  { value: 'skills', label: 'Навыки' },
  { value: 'experience', label: 'Опыт' },
  { value: 'projects', label: 'Проекты' },
  { value: 'testimonials', label: 'Отзывы' },
  { value: 'contact', label: 'Контакты' },
] as const;

type TabValue = (typeof TABS)[number]['value'];

const cloneOverrides = (value: PortfolioOverrides): PortfolioOverrides => {
  if (typeof structuredClone === 'function') return structuredClone(value);
  return JSON.parse(JSON.stringify(value)) as PortfolioOverrides;
};

export function PortfolioStudioEditor({ initialData, version, onSave }: Props) {
  const [draft, setDraft] = useState<PortfolioOverrides>(() => cloneOverrides(initialData));
  const [tab, setTab] = useState<TabValue>('general');
  const [isPending, startTransition] = useTransition();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const save = () => {
    startTransition(async () => {
      const result = await onSave(draft);
      if (result.ok) {
        toast({ title: 'Портфолио сохранено', description: `Опубликовано (версия ${version + 1})` });
      } else {
        toast({ title: 'Не удалось сохранить', description: result.error, variant: 'destructive' });
      }
    });
  };

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(draft, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'portfolio-content.json';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const handleImport = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text());
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        throw new Error('Invalid snapshot');
      }
      setDraft(parsed as PortfolioOverrides);
      toast({ title: 'Снимок загружен', description: 'Проверьте вкладки и нажмите «Сохранить»' });
    } catch {
      toast({
        title: 'Не удалось импортировать',
        description: 'Файл не похож на JSON-снимок портфолио',
        variant: 'destructive',
      });
    }
  };

  return (
    <div className="mx-auto max-w-5xl space-y-4 p-6">
      <Card>
        <CardContent className="flex flex-wrap items-center justify-between gap-3 p-4">
          <div>
            <h1 className="text-lg font-semibold">Редактор портфолио</h1>
            <p className="text-xs text-muted-foreground">Версия {version}. Изменения публикуются по кнопке «Сохранить».</p>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <Button type="button" onClick={exportJson} variant="outline" size="sm">
              <Download className="h-3.5 w-3.5" />
              Экспорт
            </Button>
            <Button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              variant="outline"
              size="sm"
            >
              <Upload className="h-3.5 w-3.5" />
              Импорт
            </Button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              className="hidden"
              onChange={handleImport}
            />
            <Button
              type="button"
              onClick={() => setDraft(cloneOverrides(initialData))}
              variant="outline"
              size="sm"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Сбросить
            </Button>
            <Button type="button" onClick={save} size="sm" disabled={isPending}>
              {isPending ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
              Сохранить
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-4 sm:p-5">
          <Tabs value={tab} onValueChange={(value) => setTab(value as TabValue)} className="space-y-4">
            <TabsList className="h-auto w-full justify-start gap-1 overflow-x-auto">
              {TABS.map((item) => (
                <TabsTrigger key={item.value} value={item.value} className="text-xs">
                  {item.label}
                </TabsTrigger>
              ))}
            </TabsList>
            <TabsContent value="general">
              <TabGeneral draft={draft} setDraft={setDraft} />
            </TabsContent>
            <TabsContent value="summary">
              <TabSummary draft={draft} setDraft={setDraft} />
            </TabsContent>
            <TabsContent value="about">
              <TabAbout draft={draft} setDraft={setDraft} />
            </TabsContent>
            <TabsContent value="skills">
              <TabSkills draft={draft} setDraft={setDraft} />
            </TabsContent>
            <TabsContent value="experience">
              <TabExperience draft={draft} setDraft={setDraft} />
            </TabsContent>
            <TabsContent value="projects">
              <TabProjects draft={draft} setDraft={setDraft} />
            </TabsContent>
            <TabsContent value="testimonials">
              <TabTestimonials draft={draft} setDraft={setDraft} />
            </TabsContent>
            <TabsContent value="contact">
              <TabContact draft={draft} setDraft={setDraft} />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
