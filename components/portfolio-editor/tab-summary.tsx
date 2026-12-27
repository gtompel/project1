'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Plus } from 'lucide-react';
import type { SummaryCardOverride } from '@/lib/portfolio-content';
import { Field, ItemCard, ListActions } from './primitives';
import { joinComma, moveItem, splitComma, uid } from './utils';
import type { EditorTabProps } from './types';

const COUNTER_KEYS = ['years', 'projects', 'technologies'] as const;
type CounterKey = (typeof COUNTER_KEYS)[number];

const isCounterKey = (key: string): key is CounterKey =>
  (COUNTER_KEYS as readonly string[]).includes(key);

export function TabSummary({ draft, setDraft }: EditorTabProps) {
  const summary = draft.summary ?? {};
  const cards = summary.cards ?? [];
  const stats = draft.stats ?? {};

  const updateSummary = (patch: Partial<NonNullable<EditorTabProps['draft']['summary']>>) => {
    setDraft((prev) => ({ ...prev, summary: { ...(prev.summary ?? {}), ...patch } }));
  };

  const updateCards = (next: SummaryCardOverride[]) => updateSummary({ cards: next });

  const updateCard = (index: number, patch: Partial<SummaryCardOverride>) => {
    updateCards(cards.map((card, i) => (i === index ? { ...card, ...patch } : card)));
  };

  const addCard = () => {
    updateCards([
      ...cards,
      { key: uid('metric'), label: 'Новая метрика', value: '—' },
    ]);
  };

  return (
    <div className="space-y-5">
      <div className="rounded-xl border bg-card/60 p-4">
        <h3 className="mb-3 text-sm font-semibold">Блок «Ключевые показатели»</h3>
        <div className="grid gap-3 md:grid-cols-2">
          <Field label="Заголовок блока" htmlFor="pe-summary-title">
            <Input
              id="pe-summary-title"
              value={summary.title ?? ''}
              onChange={(e) => updateSummary({ title: e.target.value })}
            />
          </Field>
          <Field label="Подпись у топа технологий" htmlFor="pe-summary-tech-intro">
            <Input
              id="pe-summary-tech-intro"
              value={summary.technologiesIntro ?? ''}
              onChange={(e) => updateSummary({ technologiesIntro: e.target.value })}
            />
          </Field>
          <Field
            label="Топ технологий (через запятую)"
            htmlFor="pe-summary-tech"
            className="md:col-span-2"
            hint="Показываются в hero, в блоке показателей и в окне кода"
          >
            <Input
              id="pe-summary-tech"
              value={joinComma(summary.topTechnologies ?? draft.topTechnologies)}
              onChange={(e) => updateSummary({ topTechnologies: splitComma(e.target.value) })}
            />
          </Field>
        </div>
      </div>

      <div className="rounded-xl border bg-card/60 p-4">
        <div className="mb-3 flex items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-semibold">Карточки показателей</h3>
            <p className="text-xs text-muted-foreground">
              Счётчики years / projects / technologies анимируются на странице
            </p>
          </div>
          <Button type="button" size="sm" onClick={addCard}>
            <Plus className="h-4 w-4" />
            Карточка
          </Button>
        </div>

        <div className="space-y-2">
          {cards.map((card, index) => {
            const counterKey = isCounterKey(card.key) ? card.key : null;
            return (
              <ItemCard
                key={`${card.key}-${index}`}
                title={card.label || card.key}
                hidden={card.hidden}
                badge={
                  <span className="rounded-full bg-muted px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
                    #{card.key}
                  </span>
                }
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
                <div className="grid gap-3 md:grid-cols-3">
                  <Field label="Подпись" htmlFor={`pe-card-label-${index}`}>
                    <Input
                      id={`pe-card-label-${index}`}
                      value={card.label}
                      onChange={(e) => updateCard(index, { label: e.target.value })}
                    />
                  </Field>
                  {counterKey ? (
                    <Field
                      label="Значение счётчика"
                      htmlFor={`pe-card-value-${index}`}
                      hint="Число, до которого анимируется счётчик"
                    >
                      <Input
                        id={`pe-card-value-${index}`}
                        type="number"
                        min={0}
                        value={stats[counterKey] ?? 0}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            stats: { ...(prev.stats ?? {}), [counterKey]: Number(e.target.value) },
                          }))
                        }
                      />
                    </Field>
                  ) : (
                    <Field label="Значение" htmlFor={`pe-card-value-${index}`}>
                      <Input
                        id={`pe-card-value-${index}`}
                        value={card.value ?? ''}
                        onChange={(e) => updateCard(index, { value: e.target.value })}
                      />
                    </Field>
                  )}
                  <Field label="Суффикс (например, +)" htmlFor={`pe-card-suffix-${index}`}>
                    <Input
                      id={`pe-card-suffix-${index}`}
                      value={card.suffix ?? ''}
                      onChange={(e) => updateCard(index, { suffix: e.target.value })}
                    />
                  </Field>
                </div>
              </ItemCard>
            );
          })}
        </div>
      </div>
    </div>
  );
}
