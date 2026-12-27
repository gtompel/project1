'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Plus } from 'lucide-react';
import {
  DEFAULT_SECTION_ORDER,
  SECTION_LABELS,
  type NavItemOverride,
  type SectionId,
} from '@/lib/portfolio-content';
import { Field, ItemCard, ListActions } from './primitives';
import { moveItem } from './utils';
import type { EditorTabProps } from './types';

const HERO_FIELDS: Array<{
  key: keyof NonNullable<EditorTabProps['draft']['hero']>;
  label: string;
  multiline?: boolean;
  hint?: string;
}> = [
  {
    key: 'title',
    label: 'Имя',
    hint: 'Крупный заголовок в шапке и строка name в окне кода',
  },
  {
    key: 'subtitle',
    label: 'Должность (роль)',
    hint: 'Строка под именем и строка role в окне кода',
  },
  { key: 'description', label: 'Описание', multiline: true, hint: 'Абзац под ролью в шапке' },
  { key: 'primaryCta', label: 'Главная кнопка', hint: 'Кнопка «Связаться» в шапке' },
  {
    key: 'secondaryCta',
    label: 'Вторая кнопка',
    hint: 'Кнопка «Мои проекты» в шапке',
  },
  {
    key: 'badge',
    label: 'Бейдж «Открыт к предложениям»',
    hint: 'Плашка с пульсирующей точкой над именем',
  },
  {
    key: 'focus',
    label: 'Фокус',
    hint: 'Строка focus в окне кода и подпись внизу окна',
  },
  { key: 'scrollHint', label: 'Подсказка скролла', hint: 'Текст над стрелкой под шапкой' },
];

export function TabGeneral({ draft, setDraft }: EditorTabProps) {
  const [newNavId, setNewNavId] = useState<string>('');

  const hero = draft.hero ?? {};
  const nav = draft.nav ?? [];
  const sectionOrder =
    draft.sectionOrder && draft.sectionOrder.length > 0 ? draft.sectionOrder : DEFAULT_SECTION_ORDER;
  const hiddenSections = draft.hiddenSections ?? [];

  const updateHero = (key: string, value: string) => {
    setDraft((prev) => ({ ...prev, hero: { ...(prev.hero ?? {}), [key]: value } }));
  };

  const updateSectionOrder = (next: SectionId[]) => {
    setDraft((prev) => ({ ...prev, sectionOrder: next }));
  };

  const toggleSectionHidden = (id: SectionId) => {
    setDraft((prev) => {
      const current = prev.hiddenSections ?? [];
      const wasHidden = current.includes(id);
      const hiddenSections = wasHidden
        ? current.filter((item) => item !== id)
        : [...current, id];

      // При возврате секции восстанавливаем её пункт в навигации
      let nav = prev.nav ?? [];
      if (wasHidden) {
        if (!nav.some((item) => item.id === id)) {
          nav = [...nav, { id, label: SECTION_LABELS[id] }];
        } else {
          nav = nav.map((item) =>
            item.id === id && item.hidden ? { ...item, hidden: false } : item,
          );
        }
      }

      return { ...prev, hiddenSections, nav };
    });
  };

  const updateNav = (next: NavItemOverride[]) => {
    setDraft((prev) => ({ ...prev, nav: next }));
  };

  const availableForNav = DEFAULT_SECTION_ORDER.filter(
    (id) => !nav.some((item) => item.id === id),
  );

  const addNavItem = () => {
    if (!newNavId) return;
    const id = newNavId as SectionId;
    updateNav([...nav, { id, label: SECTION_LABELS[id] }]);
    setNewNavId('');
  };

  return (
    <div className="space-y-5">
      <div className="rounded-xl border bg-card/60 p-4">
        <h3 className="mb-3 text-sm font-semibold">Шапка и футер</h3>
        <div className="grid gap-3 md:grid-cols-2">
          <Field label="Логотип / имя в шапке" htmlFor="pe-logo">
            <Input
              id="pe-logo"
              value={draft.header?.logo ?? ''}
              onChange={(e) =>
                setDraft((prev) => ({ ...prev, header: { ...(prev.header ?? {}), logo: e.target.value } }))
              }
            />
          </Field>
          <Field label="Копирайт в футере" htmlFor="pe-rights">
            <Input
              id="pe-rights"
              value={draft.footer?.rights ?? ''}
              onChange={(e) =>
                setDraft((prev) => ({
                  ...prev,
                  footer: { ...(prev.footer ?? {}), rights: e.target.value },
                }))
              }
            />
          </Field>
        </div>
      </div>

      <div className="rounded-xl border bg-card/60 p-4">
        <h3 className="mb-3 text-sm font-semibold">Hero-секция</h3>
        <div className="grid gap-3 md:grid-cols-2">
          {HERO_FIELDS.map((field) => (
            <Field
              key={field.key}
              label={field.label}
              hint={field.hint}
              htmlFor={`pe-hero-${field.key}`}
              className={field.multiline ? 'md:col-span-2' : undefined}
            >
              {field.multiline ? (
                <Textarea
                  id={`pe-hero-${field.key}`}
                  rows={3}
                  value={hero[field.key] ?? ''}
                  onChange={(e) => updateHero(field.key, e.target.value)}
                />
              ) : (
                <Input
                  id={`pe-hero-${field.key}`}
                  value={hero[field.key] ?? ''}
                  onChange={(e) => updateHero(field.key, e.target.value)}
                />
              )}
            </Field>
          ))}
        </div>
      </div>

      <div className="rounded-xl border bg-card/60 p-4">
        <div className="mb-3 flex items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-semibold">Порядок и видимость секций</h3>
            <p className="text-xs text-muted-foreground">
              Скрытые секции исчезают со страницы и из навигации
            </p>
          </div>
        </div>
        <div className="space-y-2">
          {sectionOrder.map((id, index) => {
            const isHidden = hiddenSections.includes(id);
            return (
              <ItemCard
                key={id}
                title={SECTION_LABELS[id]}
                hidden={isHidden}
                badge={
                  <span className="rounded-full bg-muted px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
                    #{id}
                  </span>
                }
                actions={
                  <ListActions
                    index={index}
                    total={sectionOrder.length}
                    hidden={isHidden}
                    onUp={() => updateSectionOrder(moveItem(sectionOrder, index, -1))}
                    onDown={() => updateSectionOrder(moveItem(sectionOrder, index, 1))}
                    onToggleHidden={() => toggleSectionHidden(id)}
                  />
                }
              >
                <p className="text-xs text-muted-foreground">
                  {isHidden ? 'Секция скрыта — включите глаз, чтобы вернуть.' : 'Секция видна на странице.'}
                </p>
              </ItemCard>
            );
          })}
        </div>
      </div>

      <div className="rounded-xl border bg-card/60 p-4">
        <h3 className="mb-3 text-sm font-semibold">Навигация</h3>
        <div className="space-y-2">
          {nav.map((item, index) => (
            <ItemCard
              key={`${item.id}-${index}`}
              title={SECTION_LABELS[item.id as SectionId] ?? item.id}
              hidden={item.hidden}
              badge={
                <span className="rounded-full bg-muted px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
                  #{item.id}
                </span>
              }
              actions={
                <ListActions
                  index={index}
                  total={nav.length}
                  hidden={item.hidden}
                  onUp={() => updateNav(moveItem(nav, index, -1))}
                  onDown={() => updateNav(moveItem(nav, index, 1))}
                  onToggleHidden={() =>
                    updateNav(
                      nav.map((entry, i) =>
                        i === index ? { ...entry, hidden: !entry.hidden } : entry,
                      ),
                    )
                  }
                  onDelete={() => updateNav(nav.filter((_, i) => i !== index))}
                />
              }
            >
              <Field label="Текст пункта" htmlFor={`pe-nav-${item.id}`}>
                <Input
                  id={`pe-nav-${item.id}`}
                  value={item.label}
                  onChange={(e) =>
                    updateNav(
                      nav.map((entry, i) =>
                        i === index ? { ...entry, label: e.target.value } : entry,
                      ),
                    )
                  }
                />
              </Field>
            </ItemCard>
          ))}
        </div>
        {availableForNav.length === 0 ? (
          <p className="mt-3 text-xs text-muted-foreground">
            Все секции уже есть в меню. Порядок пунктов задаётся стрелками выше.
          </p>
        ) : (
          <div className="mt-3 flex flex-col gap-2 sm:flex-row">
            <Select value={newNavId} onValueChange={setNewNavId}>
              <SelectTrigger className="sm:flex-1" aria-label="Секция для пункта меню">
                <SelectValue placeholder="Добавить пункт меню…" />
              </SelectTrigger>
              <SelectContent>
                {availableForNav.map((id) => (
                  <SelectItem key={id} value={id}>
                    {SECTION_LABELS[id]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button type="button" size="sm" onClick={addNavItem} disabled={!newNavId}>
              <Plus className="h-4 w-4" />
              Добавить пункт
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
