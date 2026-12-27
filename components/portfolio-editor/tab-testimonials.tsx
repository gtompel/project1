'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Plus } from 'lucide-react';
import type { TestimonialOverride } from '@/lib/portfolio-content';
import { Field, ItemCard, ListActions } from './primitives';
import { moveItem, uid } from './utils';
import type { EditorTabProps } from './types';

export function TabTestimonials({ draft, setDraft }: EditorTabProps) {
  const testimonials = draft.testimonials ?? {};
  const items = testimonials.items ?? [];

  const updateTestimonials = (
    patch: Partial<NonNullable<EditorTabProps['draft']['testimonials']>>,
  ) => {
    setDraft((prev) => ({ ...prev, testimonials: { ...(prev.testimonials ?? {}), ...patch } }));
  };

  const updateItems = (next: TestimonialOverride[]) => updateTestimonials({ items: next });

  const updateItem = (index: number, patch: Partial<TestimonialOverride>) => {
    updateItems(items.map((item, i) => (i === index ? { ...item, ...patch } : item)));
  };

  const addItem = () => {
    updateItems([
      ...items,
      {
        id: uid('testimonial'),
        name: 'Новый отзыв',
        role: '',
        company: '',
        content: '',
        rating: 5,
        project: '',
      },
    ]);
  };

  return (
    <div className="space-y-5">
      <div className="rounded-xl border bg-card/60 p-4">
        <h3 className="mb-3 text-sm font-semibold">Раздел «Отзывы»</h3>
        <div className="grid gap-3">
          <Field label="Заголовок раздела" htmlFor="pe-testi-title">
            <Input
              id="pe-testi-title"
              value={testimonials.title ?? ''}
              onChange={(e) => updateTestimonials({ title: e.target.value })}
            />
          </Field>
          <Field label="Описание раздела" htmlFor="pe-testi-desc">
            <Textarea
              id="pe-testi-desc"
              rows={2}
              value={testimonials.description ?? ''}
              onChange={(e) => updateTestimonials({ description: e.target.value })}
            />
          </Field>
        </div>
      </div>

      <div className="rounded-xl border bg-card/60 p-4">
        <div className="mb-3 flex items-center justify-between gap-2">
          <h3 className="text-sm font-semibold">Отзывы</h3>
          <Button type="button" size="sm" onClick={addItem}>
            <Plus className="h-4 w-4" />
            Отзыв
          </Button>
        </div>

        <div className="space-y-2">
          {items.map((item, index) => (
            <ItemCard
              key={item.id ?? index}
              title={item.name || 'Без имени'}
              hidden={item.hidden}
              actions={
                <ListActions
                  index={index}
                  total={items.length}
                  hidden={item.hidden}
                  onUp={() => updateItems(moveItem(items, index, -1))}
                  onDown={() => updateItems(moveItem(items, index, 1))}
                  onToggleHidden={() => updateItem(index, { hidden: !item.hidden })}
                  onDelete={() => updateItems(items.filter((_, i) => i !== index))}
                />
              }
            >
              <div className="grid gap-3 md:grid-cols-2">
                <Field label="Имя" htmlFor={`pe-testi-name-${index}`}>
                  <Input
                    id={`pe-testi-name-${index}`}
                    value={item.name}
                    onChange={(e) => updateItem(index, { name: e.target.value })}
                  />
                </Field>
                <Field label="Должность" htmlFor={`pe-testi-role-${index}`}>
                  <Input
                    id={`pe-testi-role-${index}`}
                    value={item.role}
                    onChange={(e) => updateItem(index, { role: e.target.value })}
                  />
                </Field>
                <Field label="Компания" htmlFor={`pe-testi-company-${index}`}>
                  <Input
                    id={`pe-testi-company-${index}`}
                    value={item.company ?? ''}
                    onChange={(e) => updateItem(index, { company: e.target.value })}
                  />
                </Field>
                <Field label="Проект" htmlFor={`pe-testi-project-${index}`}>
                  <Input
                    id={`pe-testi-project-${index}`}
                    value={item.project ?? ''}
                    onChange={(e) => updateItem(index, { project: e.target.value })}
                  />
                </Field>
                <Field label="Оценка (1–5)" htmlFor={`pe-testi-rating-${index}`}>
                  <Input
                    id={`pe-testi-rating-${index}`}
                    type="number"
                    min={1}
                    max={5}
                    value={item.rating}
                    onChange={(e) =>
                      updateItem(index, {
                        rating: Math.min(5, Math.max(1, Number(e.target.value) || 1)),
                      })
                    }
                  />
                </Field>
                <Field label="Текст отзыва" htmlFor={`pe-testi-content-${index}`} className="md:col-span-2">
                  <Textarea
                    id={`pe-testi-content-${index}`}
                    rows={3}
                    value={item.content}
                    onChange={(e) => updateItem(index, { content: e.target.value })}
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
