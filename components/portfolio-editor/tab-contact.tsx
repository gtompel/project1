'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Plus } from 'lucide-react';
import type { ContactLinkOverride } from '@/lib/portfolio-content';
import { Field, ItemCard, ListActions } from './primitives';
import { moveItem, uid } from './utils';
import type { EditorTabProps } from './types';

const ICON_OPTIONS = [
  { value: 'mail', label: 'Почта' },
  { value: 'send', label: 'Telegram' },
  { value: 'github', label: 'GitHub' },
];

export function TabContact({ draft, setDraft }: EditorTabProps) {
  const contact = draft.contact ?? {};
  const links = contact.links ?? [];

  const updateContact = (
    patch: Partial<NonNullable<EditorTabProps['draft']['contact']>>,
  ) => {
    setDraft((prev) => ({ ...prev, contact: { ...(prev.contact ?? {}), ...patch } }));
  };

  const updateLinks = (next: ContactLinkOverride[]) => updateContact({ links: next });

  const updateLink = (index: number, patch: Partial<ContactLinkOverride>) => {
    updateLinks(links.map((link, i) => (i === index ? { ...link, ...patch } : link)));
  };

  const addLink = () => {
    updateLinks([
      ...links,
      { id: uid('link'), label: 'Новый контакт', value: '', href: 'https://', icon: 'mail' },
    ]);
  };

  return (
    <div className="space-y-5">
      <div className="rounded-xl border bg-card/60 p-4">
        <h3 className="mb-3 text-sm font-semibold">Раздел «Контакты»</h3>
        <div className="grid gap-3">
          <Field label="Заголовок раздела" htmlFor="pe-contact-title">
            <Input
              id="pe-contact-title"
              value={contact.title ?? ''}
              onChange={(e) => updateContact({ title: e.target.value })}
            />
          </Field>
          <Field label="Описание раздела" htmlFor="pe-contact-desc">
            <Textarea
              id="pe-contact-desc"
              rows={2}
              value={contact.description ?? ''}
              onChange={(e) => updateContact({ description: e.target.value })}
            />
          </Field>
        </div>
      </div>

      <div className="rounded-xl border bg-card/60 p-4">
        <div className="mb-3 flex items-center justify-between gap-2">
          <h3 className="text-sm font-semibold">Контактные ссылки</h3>
          <Button type="button" size="sm" onClick={addLink}>
            <Plus className="h-4 w-4" />
            Ссылка
          </Button>
        </div>

        <div className="space-y-2">
          {links.map((link, index) => (
            <ItemCard
              key={`${link.id}-${index}`}
              title={link.label || link.value || 'Без названия'}
              hidden={link.hidden}
              actions={
                <ListActions
                  index={index}
                  total={links.length}
                  hidden={link.hidden}
                  onUp={() => updateLinks(moveItem(links, index, -1))}
                  onDown={() => updateLinks(moveItem(links, index, 1))}
                  onToggleHidden={() => updateLink(index, { hidden: !link.hidden })}
                  onDelete={() => updateLinks(links.filter((_, i) => i !== index))}
                />
              }
            >
              <div className="grid gap-3 md:grid-cols-2">
                <Field label="Подпись" htmlFor={`pe-link-label-${index}`}>
                  <Input
                    id={`pe-link-label-${index}`}
                    value={link.label}
                    onChange={(e) => updateLink(index, { label: e.target.value })}
                  />
                </Field>
                <Field label="Значение (отображается)" htmlFor={`pe-link-value-${index}`}>
                  <Input
                    id={`pe-link-value-${index}`}
                    value={link.value}
                    onChange={(e) => updateLink(index, { value: e.target.value })}
                  />
                </Field>
                <Field label="Ссылка (href)" htmlFor={`pe-link-href-${index}`}>
                  <Input
                    id={`pe-link-href-${index}`}
                    value={link.href}
                    onChange={(e) => updateLink(index, { href: e.target.value })}
                    placeholder="mailto:… или https://…"
                  />
                </Field>
                <Field label="Иконка">
                  <Select
                    value={link.icon ?? 'mail'}
                    onValueChange={(value) => updateLink(index, { icon: value })}
                  >
                    <SelectTrigger aria-label="Иконка ссылки">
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
              </div>
            </ItemCard>
          ))}
        </div>
      </div>
    </div>
  );
}
