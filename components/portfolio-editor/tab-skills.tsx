'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Plus } from 'lucide-react';
import type { SkillsCategory } from '@/lib/portfolio-content';
import { Field, ItemCard, ListActions } from './primitives';
import { joinComma, moveItem, splitComma } from './utils';
import type { EditorTabProps } from './types';

const ICON_OPTIONS = [
  { value: 'frontend', label: 'Frontend (глобус)' },
  { value: 'backend', label: 'Backend (сервер)' },
  { value: 'devops', label: 'DevOps (база)' },
];

export function TabSkills({ draft, setDraft }: EditorTabProps) {
  const skills = draft.skills ?? {};
  const categories = skills.categories ?? draft.skillsCategories ?? [];

  const updateSkills = (
    patch: Partial<NonNullable<EditorTabProps['draft']['skills']>>,
  ) => {
    setDraft((prev) => ({ ...prev, skills: { ...(prev.skills ?? {}), ...patch } }));
  };

  const updateCategories = (next: SkillsCategory[]) => updateSkills({ categories: next });

  const updateCategory = (index: number, patch: Partial<SkillsCategory>) => {
    updateCategories(categories.map((category, i) => (i === index ? { ...category, ...patch } : category)));
  };

  return (
    <div className="space-y-5">
      <div className="rounded-xl border bg-card/60 p-4">
        <h3 className="mb-3 text-sm font-semibold">Раздел «Технические навыки»</h3>
        <div className="grid gap-3">
          <Field label="Заголовок раздела" htmlFor="pe-skills-title">
            <Input
              id="pe-skills-title"
              value={skills.title ?? ''}
              onChange={(e) => updateSkills({ title: e.target.value })}
            />
          </Field>
          <Field label="Описание раздела" htmlFor="pe-skills-desc">
            <Textarea
              id="pe-skills-desc"
              rows={2}
              value={skills.description ?? draft.skillsDescription ?? ''}
              onChange={(e) => updateSkills({ description: e.target.value })}
            />
          </Field>
        </div>
      </div>

      <div className="rounded-xl border bg-card/60 p-4">
        <div className="mb-3 flex items-center justify-between gap-2">
          <h3 className="text-sm font-semibold">Категории</h3>
          <Button
            type="button"
            size="sm"
            onClick={() =>
              updateCategories([...categories, { title: 'Новая категория', icon: 'frontend', items: [] }])
            }
          >
            <Plus className="h-4 w-4" />
            Категория
          </Button>
        </div>

        <div className="space-y-2">
          {categories.map((category, index) => (
            <ItemCard
              key={index}
              title={category.title || 'Без названия'}
              hidden={category.hidden}
              badge={
                <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] text-muted-foreground">
                  {category.items.length}
                </span>
              }
              actions={
                <ListActions
                  index={index}
                  total={categories.length}
                  hidden={category.hidden}
                  onUp={() => updateCategories(moveItem(categories, index, -1))}
                  onDown={() => updateCategories(moveItem(categories, index, 1))}
                  onToggleHidden={() => updateCategory(index, { hidden: !category.hidden })}
                  onDelete={() => updateCategories(categories.filter((_, i) => i !== index))}
                />
              }
            >
              <div className="grid gap-3 md:grid-cols-[1fr_200px]">
                <Field label="Название" htmlFor={`pe-skill-title-${index}`}>
                  <Input
                    id={`pe-skill-title-${index}`}
                    value={category.title}
                    onChange={(e) => updateCategory(index, { title: e.target.value })}
                  />
                </Field>
                <Field label="Иконка">
                  <Select
                    value={category.icon ?? 'frontend'}
                    onValueChange={(value) => updateCategory(index, { icon: value })}
                  >
                    <SelectTrigger aria-label="Иконка категории">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {ICON_OPTIONS.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Field>
                <Field
                  label="Навыки (через запятую или с новой строки)"
                  htmlFor={`pe-skill-items-${index}`}
                  className="md:col-span-2"
                >
                  <Textarea
                    id={`pe-skill-items-${index}`}
                    rows={3}
                    value={joinComma(category.items)}
                    onChange={(e) => updateCategory(index, { items: splitComma(e.target.value) })}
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
