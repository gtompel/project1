'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Plus } from 'lucide-react';
import type { AboutCardOverride } from '@/lib/portfolio-content';
import { Field, ItemCard, ListActions } from './primitives';
import { moveItem } from './utils';
import type { EditorTabProps } from './types';

const ICON_OPTIONS = [
  { value: 'code', label: 'Код' },
  { value: 'briefcase', label: 'Проекты (портфель)' },
  { value: 'globe', label: 'Глобус (философия)' },
];

export function TabAbout({ draft, setDraft }: EditorTabProps) {
  const about = draft.about ?? {};
  const cards = about.cards ?? [];

  const updateAbout = (patch: Partial<NonNullable<EditorTabProps['draft']['about']>>) => {
    setDraft((prev) => ({ ...prev, about: { ...(prev.about ?? {}), ...patch } }));
  };

  const updateCards = (next: AboutCardOverride[]) => updateAbout({ cards: next });

  const updateCard = (index: number, patch: Partial<AboutCardOverride>) => {
    updateCards(cards.map((card, i) => (i === index ? { ...card, ...patch } : card)));
  };

  return (
    <div className="space-y-5">
      <div className="rounded-xl border bg-card/60 p-4">
        <h3 className="mb-3 text-sm font-semibold">Раздел «Обо мне»</h3>
        <Field label="Заголовок раздела" htmlFor="pe-about-title">
          <Input
            id="pe-about-title"
            value={about.title ?? ''}
            onChange={(e) => updateAbout({ title: e.target.value })}
          />
        </Field>
      </div>

      <div className="rounded-xl border bg-card/60 p-4">
        <div className="mb-3 flex items-center justify-between gap-2">
          <h3 className="text-sm font-semibold">Карточки</h3>
          <Button
            type="button"
            size="sm"
            onClick={() =>
              updateCards([...cards, { title: 'Новая карточка', description: '', icon: 'code' }])
            }
          >
            <Plus className="h-4 w-4" />
            Карточка
          </Button>
        </div>

        <div className="space-y-2">
          {cards.map((card, index) => (
            <ItemCard
              key={index}
              title={card.title || 'Без названия'}
              hidden={card.hidden}
              actions={
                <ListActions
                  index={index}
                  total={cards.length}
                  hidden={card.hidden}
                  onUp={() => updateCards(moveItem(cards, index, -1))}
                  onDown={() => updateCards(moveItem(cards, index, 1))}
                  onToggleHidden={() => updateCard(index, { hidden: !card.hidden })}
                  onDelete={() => updateCards(cards.filter((_, i) => i !== index))}
                />
              }
            >
              <div className="grid gap-3 md:grid-cols-[1fr_180px]">
                <Field label="Заголовок" htmlFor={`pe-about-card-title-${index}`}>
                  <Input
                    id={`pe-about-card-title-${index}`}
                    value={card.title}
                    onChange={(e) => updateCard(index, { title: e.target.value })}
                  />
                </Field>
                <Field label="Иконка">
                  <Select
                    value={card.icon ?? 'code'}
                    onValueChange={(value) => updateCard(index, { icon: value })}
                  >
                    <SelectTrigger aria-label="Иконка карточки">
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
                  label="Описание"
                  htmlFor={`pe-about-card-desc-${index}`}
                  className="md:col-span-2"
                >
                  <Textarea
                    id={`pe-about-card-desc-${index}`}
                    rows={2}
                    value={card.description}
                    onChange={(e) => updateCard(index, { description: e.target.value })}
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
