'use client';

import React, { useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import { Download, RotateCcw, Save, Upload } from 'lucide-react';
import {
  clearPortfolioOverrides,
  writePortfolioOverrides,
  type PortfolioOverrides,
} from '@/lib/portfolio-content';
import { TabGeneral } from '@/components/portfolio-editor/tab-general';
import { TabSummary } from '@/components/portfolio-editor/tab-summary';
import { TabAbout } from '@/components/portfolio-editor/tab-about';
import { TabSkills } from '@/components/portfolio-editor/tab-skills';
import { TabExperience } from '@/components/portfolio-editor/tab-experience';
import { TabProjects } from '@/components/portfolio-editor/tab-projects';
import { TabTestimonials } from '@/components/portfolio-editor/tab-testimonials';
import { TabContact } from '@/components/portfolio-editor/tab-contact';

type PortfolioEditorModalProps = {
  isOpen: boolean;
  onClose: () => void;
  initialValue: PortfolioOverrides;
  onSave: (value: PortfolioOverrides) => void;
};

const TABS = [
  { value: 'general', label: 'Шапка и секции', hint: 'Имя, кнопка, бейдж, порядок секций, меню' },
  { value: 'summary', label: 'Показатели', hint: 'Счётчики лет / проектов / технологий' },
  { value: 'about', label: 'Обо мне', hint: 'Карточки описания' },
  { value: 'skills', label: 'Навыки', hint: 'Категории и уровни владения' },
  { value: 'experience', label: 'Опыт', hint: 'Места работы и проекты' },
  { value: 'projects', label: 'Проекты', hint: 'Карточки, кейсы, демо-модули' },
  { value: 'testimonials', label: 'Отзывы', hint: 'Видимость раздела и карточки' },
  { value: 'contact', label: 'Контакты', hint: 'Ссылки: почта, Telegram, GitHub' },
] as const;

type TabValue = (typeof TABS)[number]['value'];

const cloneOverrides = (value: PortfolioOverrides): PortfolioOverrides => {
  if (typeof structuredClone === 'function') return structuredClone(value);
  return JSON.parse(JSON.stringify(value)) as PortfolioOverrides;
};

export function PortfolioEditorModal({ isOpen, onClose, ...rest }: PortfolioEditorModalProps) {
  // Ключ по isOpen пересоздаёт содержимое при каждом открытии:
  // черновик инициализируется свежим снимком без setState в effect
  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <EditorBody key={isOpen ? 'open' : 'closed'} isOpen={isOpen} onClose={onClose} {...rest} />
    </Dialog>
  );
}

function EditorBody({
  isOpen,
  onClose,
  initialValue,
  onSave,
}: PortfolioEditorModalProps) {
  const [draft, setDraft] = useState<PortfolioOverrides>(() => cloneOverrides(initialValue));
  const [tab, setTab] = useState<TabValue>('general');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const save = () => {
    writePortfolioOverrides(draft);
    onSave(draft);
    onClose();
    toast({
      title: 'Портфолио обновлено',
      description: 'Изменения применены на странице и сохранены в браузере',
    });
  };

  const reset = () => {
    clearPortfolioOverrides();
    onSave({});
    onClose();
    toast({
      title: 'Изменения сброшены',
      description: 'Портфолио вернулось к исходному контенту',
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
    toast({
      title: 'Снимок экспортирован',
      description: 'Файл portfolio-content.json сохранён',
    });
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
      toast({
        title: 'Снимок загружен',
        description: 'Проверьте вкладки и нажмите «Сохранить», чтобы применить',
      });
    } catch {
      toast({
        title: 'Не удалось импортировать',
        description: 'Файл не похож на JSON-снимок портфолио',
        variant: 'destructive',
      });
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="flex max-h-[92vh] w-[calc(100%-1.5rem)] max-w-5xl flex-col gap-0 overflow-hidden p-0 sm:max-w-5xl">
        <DialogHeader className="shrink-0 border-b p-5 pr-14">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-1">
              <DialogTitle className="flex items-center gap-2 text-lg">
                Редактор портфолио
                <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-primary">
                  dev
                </span>
              </DialogTitle>
              <DialogDescription className="text-xs">
                Каждый блок страницы соответствует своей вкладке. Наведите курсор на вкладку —
                увидите, что в ней настраивается. Изменения применяются по кнопке «Сохранить».
              </DialogDescription>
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
              <Button type="button" onClick={reset} variant="outline" size="sm">
                <RotateCcw className="h-3.5 w-3.5" />
                Сбросить
              </Button>
              <Button type="button" onClick={save} size="sm">
                <Save className="h-3.5 w-3.5" />
                Сохранить
              </Button>
            </div>
          </div>
        </DialogHeader>

        <Tabs
          value={tab}
          onValueChange={(value) => setTab(value as TabValue)}
          className="flex min-h-0 flex-1 flex-col"
        >
          <div className="shrink-0 border-b px-4 pt-3">
            <TabsList className="h-auto w-full justify-start gap-1 overflow-x-auto bg-transparent p-0">
              {TABS.map((item) => (
                <TabsTrigger
                  key={item.value}
                  value={item.value}
                  title={item.hint}
                  className="rounded-lg px-3 py-1.5 text-xs data-[state=active]:bg-primary/10 data-[state=active]:text-primary data-[state=active]:shadow-none"
                >
                  {item.label}
                </TabsTrigger>
              ))}
            </TabsList>
            <p className="px-1 pt-2 pb-2 text-[11px] text-muted-foreground">
              {TABS.find((item) => item.value === tab)?.hint}
            </p>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-5">
            <TabsContent value="general" className="mt-0">
              <TabGeneral draft={draft} setDraft={setDraft} />
            </TabsContent>
            <TabsContent value="summary" className="mt-0">
              <TabSummary draft={draft} setDraft={setDraft} />
            </TabsContent>
            <TabsContent value="about" className="mt-0">
              <TabAbout draft={draft} setDraft={setDraft} />
            </TabsContent>
            <TabsContent value="skills" className="mt-0">
              <TabSkills draft={draft} setDraft={setDraft} />
            </TabsContent>
            <TabsContent value="experience" className="mt-0">
              <TabExperience draft={draft} setDraft={setDraft} />
            </TabsContent>
            <TabsContent value="projects" className="mt-0">
              <TabProjects draft={draft} setDraft={setDraft} />
            </TabsContent>
            <TabsContent value="testimonials" className="mt-0">
              <TabTestimonials draft={draft} setDraft={setDraft} />
            </TabsContent>
            <TabsContent value="contact" className="mt-0">
              <TabContact draft={draft} setDraft={setDraft} />
            </TabsContent>
          </div>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
