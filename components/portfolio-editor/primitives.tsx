'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { ArrowDown, ArrowUp, Eye, EyeOff, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Field({
  label,
  htmlFor,
  hint,
  className,
  children,
}: {
  label: string;
  htmlFor?: string;
  hint?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn('grid gap-1.5', className)}>
      <Label htmlFor={htmlFor} className="text-xs font-medium text-muted-foreground">
        {label}
      </Label>
      {children}
      {hint ? <p className="text-[11px] leading-snug text-muted-foreground/80">{hint}</p> : null}
    </div>
  );
}

export function ListActions({
  index,
  total,
  hidden,
  onUp,
  onDown,
  onToggleHidden,
  onDelete,
}: {
  index: number;
  total: number;
  hidden?: boolean;
  onUp: () => void;
  onDown: () => void;
  onToggleHidden?: () => void;
  onDelete?: () => void;
}) {
  return (
    <div className="flex shrink-0 items-center gap-0.5">
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="h-7 w-7"
        disabled={index === 0}
        onClick={onUp}
        aria-label="Переместить выше"
        title="Выше"
      >
        <ArrowUp className="h-3.5 w-3.5" />
      </Button>
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="h-7 w-7"
        disabled={index === total - 1}
        onClick={onDown}
        aria-label="Переместить ниже"
        title="Ниже"
      >
        <ArrowDown className="h-3.5 w-3.5" />
      </Button>
      {onToggleHidden ? (
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className={cn('h-7 w-7', hidden && 'text-amber-500')}
          onClick={onToggleHidden}
          aria-label={hidden ? 'Показать' : 'Скрыть'}
          title={hidden ? 'Показать' : 'Скрыть'}
        >
          {hidden ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
        </Button>
      ) : null}
      {onDelete ? (
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="h-7 w-7 text-muted-foreground hover:text-destructive"
          onClick={onDelete}
          aria-label="Удалить"
          title="Удалить"
        >
          <Trash2 className="h-3.5 w-3.5" />
        </Button>
      ) : null}
    </div>
  );
}

export function ItemCard({
  title,
  badge,
  actions,
  hidden,
  className,
  children,
}: {
  title: string;
  badge?: React.ReactNode;
  actions?: React.ReactNode;
  hidden?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        'rounded-xl border bg-card/60 p-3 transition-colors',
        hidden && 'border-dashed border-amber-500/50 bg-amber-500/5 opacity-80',
        className,
      )}
    >
      <div className="mb-3 flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <span className="truncate text-sm font-semibold">{title}</span>
          {hidden ? (
            <span className="rounded-full bg-amber-500/15 px-2 py-0.5 text-[10px] font-medium text-amber-600 dark:text-amber-300">
              скрыто
            </span>
          ) : null}
          {badge}
        </div>
        {actions}
      </div>
      {children}
    </div>
  );
}
