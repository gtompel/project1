'use client';
import React from 'react';
import { badgeVariants } from '@/components/ui/badge';
import { FileText, Play } from 'lucide-react';
import { Github } from '@/components/icons/github';
import { cn } from '@/lib/utils';
import { getDemoModuleByProjectKey } from '@/lib/demo-modules';
import { useDemoModules } from '@/components/demo-modules-provider';

export interface LiveDemoBadgesProps {
  demoUrl?: string;
  sourceUrl?: string;
  caseStudyUrl?: string;
  projectKey?: string;
  className?: string;
  classNameBadgeDemo?: string;
  classNameBadgeSource?: string;
}

export function LiveDemoBadges({
  demoUrl,
  sourceUrl,
  caseStudyUrl,
  projectKey,
  className = '',
  classNameBadgeDemo = '',
  classNameBadgeSource = '',
}: LiveDemoBadgesProps) {
  const { modules } = useDemoModules();
  const demoModule = getDemoModuleByProjectKey(projectKey);
  const resolvedDemoUrl = demoModule
    ? modules[demoModule.id]
      ? demoModule.href
      : demoModule.fallbackUrl
    : demoUrl;
  const isInternalDemo = Boolean(resolvedDemoUrl?.startsWith('/'));
  const badges = [];

  if (resolvedDemoUrl) {
    badges.push(
      <a
        key="demo"
        href={resolvedDemoUrl}
        target={isInternalDemo ? undefined : '_blank'}
        rel={isInternalDemo ? undefined : 'noopener noreferrer'}
        className={cn(
          badgeVariants({ variant: 'default' }),
          'cursor-pointer border-emerald-500/30 bg-emerald-500/10 text-emerald-600 hover:bg-emerald-500/20 dark:border-[#50fa7b]/30 dark:bg-[#50fa7b]/10 dark:text-[#50fa7b] dark:hover:bg-[#50fa7b]/20',
          className,
          classNameBadgeDemo,
        )}
        onClick={(e) => e.stopPropagation()}
      >
        <Play className="mr-1 h-3 w-3" />
        Попробовать демо
      </a>,
    );
  }

  if (sourceUrl) {
    badges.push(
      <a
        key="source"
        href={sourceUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          badgeVariants({ variant: 'secondary' }),
          'cursor-pointer border-border/60 bg-muted text-foreground hover:bg-muted/70',
          className,
          classNameBadgeSource,
        )}
        onClick={(e) => e.stopPropagation()}
      >
        <Github className="mr-1 h-3 w-3" />
        Исходный код
      </a>,
    );
  }

  if (caseStudyUrl) {
    badges.push(
      <button
        key="case-study"
        type="button"
        className={cn(
          badgeVariants({ variant: 'outline' }),
          'cursor-pointer border-primary/30 text-primary hover:bg-primary/10',
          className,
        )}
      >
        <FileText className="mr-1 h-3 w-3" />
        Кейс-стади
      </button>,
    );
  }

  if (badges.length === 0) return null;

  return <div className="flex flex-wrap gap-2 mb-3">{badges}</div>;
}
