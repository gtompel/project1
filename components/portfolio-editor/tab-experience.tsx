'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Plus } from 'lucide-react';
import type { ExperienceItemOverride } from '@/lib/portfolio-content';
import { Field, ItemCard, ListActions } from './primitives';
import { joinComma, joinLines, moveItem, splitComma, splitLines } from './utils';
import type { EditorTabProps } from './types';

const TYPE_OPTIONS: Array<{ value: ExperienceItemOverride['type']; label: string }> = [
  { value: 'job', label: 'Работа' },
  { value: 'project', label: 'Проект' },
  { value: 'certification', label: 'Сертификация' },
  { value: 'promotion', label: 'Повышение' },
];

export function TabExperience({ draft, setDraft }: EditorTabProps) {
  const experience = draft.experience ?? {};
  const timeline = experience.timeline ?? [];

  const updateExperience = (
    patch: Partial<NonNullable<EditorTabProps['draft']['experience']>>,
  ) => {
    setDraft((prev) => ({ ...prev, experience: { ...(prev.experience ?? {}), ...patch } }));
  };

  const updateTimeline = (next: ExperienceItemOverride[]) => updateExperience({ timeline: next });

  const updateItem = (index: number, patch: Partial<ExperienceItemOverride>) => {
    updateTimeline(timeline.map((item, i) => (i === index ? { ...item, ...patch } : item)));
  };

  const addItem = () => {
    updateTimeline([
      ...timeline,
      {
        year: '2025',
        title: 'Новая должность',
        company: '',
        description: '',
        achievements: [],
        quantifiedAchievements: [],
        technologies: [],
        type: 'job',
      },
    ]);
  };

  return (
    <div className="space-y-5">
      <div className="rounded-xl border bg-card/60 p-4">
        <h3 className="mb-3 text-sm font-semibold">Раздел «Карьерный путь»</h3>
        <div className="grid gap-3">
          <Field label="Заголовок раздела" htmlFor="pe-exp-title">
            <Input
              id="pe-exp-title"
              value={experience.title ?? ''}
              onChange={(e) => updateExperience({ title: e.target.value })}
            />
          </Field>
          <Field label="Описание раздела" htmlFor="pe-exp-desc">
            <Textarea
              id="pe-exp-desc"
              rows={2}
              value={experience.description ?? ''}
              onChange={(e) => updateExperience({ description: e.target.value })}
            />
          </Field>
        </div>
      </div>

      <div className="rounded-xl border bg-card/60 p-4">
        <div className="mb-3 flex items-center justify-between gap-2">
          <h3 className="text-sm font-semibold">Записи таймлайна</h3>
          <Button type="button" size="sm" onClick={addItem}>
            <Plus className="h-4 w-4" />
            Запись
          </Button>
        </div>

        <div className="space-y-2">
          {timeline.map((item, index) => (
            <ItemCard
              key={index}
              title={item.title || 'Без названия'}
              hidden={item.hidden}
              badge={
                <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] text-muted-foreground">
                  {item.year}
                </span>
              }
              actions={
                <ListActions
                  index={index}
                  total={timeline.length}
                  hidden={item.hidden}
                  onUp={() => updateTimeline(moveItem(timeline, index, -1))}
                  onDown={() => updateTimeline(moveItem(timeline, index, 1))}
                  onToggleHidden={() => updateItem(index, { hidden: !item.hidden })}
                  onDelete={() => updateTimeline(timeline.filter((_, i) => i !== index))}
                />
              }
            >
              <div className="grid gap-3 md:grid-cols-2">
                <Field label="Период" htmlFor={`pe-exp-year-${index}`}>
                  <Input
                    id={`pe-exp-year-${index}`}
                    value={item.year}
                    onChange={(e) => updateItem(index, { year: e.target.value })}
                  />
                </Field>
                <Field label="Тип записи">
                  <Select
                    value={item.type}
                    onValueChange={(value) =>
                      updateItem(index, { type: value as ExperienceItemOverride['type'] })
                    }
                  >
                    <SelectTrigger aria-label="Тип записи">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {TYPE_OPTIONS.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Field>
                <Field label="Должность / заголовок" htmlFor={`pe-exp-title-${index}`}>
                  <Input
                    id={`pe-exp-title-${index}`}
                    value={item.title}
                    onChange={(e) => updateItem(index, { title: e.target.value })}
                  />
                </Field>
                <Field label="Компания" htmlFor={`pe-exp-company-${index}`}>
                  <Input
                    id={`pe-exp-company-${index}`}
                    value={item.company ?? ''}
                    onChange={(e) => updateItem(index, { company: e.target.value })}
                  />
                </Field>
                <Field label="Описание" htmlFor={`pe-exp-desc-${index}`} className="md:col-span-2">
                  <Textarea
                    id={`pe-exp-desc-${index}`}
                    rows={2}
                    value={item.description}
                    onChange={(e) => updateItem(index, { description: e.target.value })}
                  />
                </Field>
                <Field
                  label="Достижения (по одному в строке)"
                  htmlFor={`pe-exp-ach-${index}`}
                >
                  <Textarea
                    id={`pe-exp-ach-${index}`}
                    rows={4}
                    value={joinLines(item.achievements)}
                    onChange={(e) => updateItem(index, { achievements: splitLines(e.target.value) })}
                  />
                </Field>
                <Field
                  label="Количественные показатели (по одному в строке)"
                  htmlFor={`pe-exp-quant-${index}`}
                >
                  <Textarea
                    id={`pe-exp-quant-${index}`}
                    rows={4}
                    value={joinLines(item.quantifiedAchievements)}
                    onChange={(e) =>
                      updateItem(index, { quantifiedAchievements: splitLines(e.target.value) })
                    }
                  />
                </Field>
                <Field
                  label="Технологии (через запятую)"
                  htmlFor={`pe-exp-tech-${index}`}
                  className="md:col-span-2"
                >
                  <Input
                    id={`pe-exp-tech-${index}`}
                    value={joinComma(item.technologies)}
                    onChange={(e) => updateItem(index, { technologies: splitComma(e.target.value) })}
                  />
                </Field>
              </div>
            </ItemCard>
          ))}
        </div>
      </div>
    </div>
  );
}
