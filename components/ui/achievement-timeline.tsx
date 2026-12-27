import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Award,
  Briefcase,
  Building2,
  Calendar,
  Check,
  TrendingUp,
} from 'lucide-react';

export interface Achievement {
  year: string;
  title: string;
  company?: string;
  description: string;
  achievements: string[];
  quantifiedAchievements?: string[]; // Конкретные количественные достижения
  technologies?: string[];
  type: 'job' | 'project' | 'certification' | 'promotion';
}

export interface AchievementTimelineProps {
  achievements: Achievement[];
  className?: string;
}

const TYPE_META: Record<
  Achievement['type'],
  {
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    dot: string;
    badge: string;
  }
> = {
  job: {
    label: 'Работа',
    icon: Briefcase,
    dot: 'bg-sky-500',
    badge: 'border-sky-500/30 bg-sky-500/10 text-sky-600 dark:border-[#8be9fd]/30 dark:bg-[#8be9fd]/10 dark:text-[#8be9fd]',
  },
  project: {
    label: 'Проект',
    icon: Award,
    dot: 'bg-emerald-500',
    badge: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:border-[#50fa7b]/30 dark:bg-[#50fa7b]/10 dark:text-[#50fa7b]',
  },
  certification: {
    label: 'Сертификация',
    icon: Award,
    dot: 'bg-violet-500',
    badge: 'border-violet-500/30 bg-violet-500/10 text-violet-600 dark:border-[#bd93f9]/30 dark:bg-[#bd93f9]/10 dark:text-[#bd93f9]',
  },
  promotion: {
    label: 'Повышение',
    icon: TrendingUp,
    dot: 'bg-amber-500',
    badge: 'border-amber-500/30 bg-amber-500/10 text-amber-600 dark:border-[#ffb86c]/30 dark:bg-[#ffb86c]/10 dark:text-[#ffb86c]',
  },
};

export function AchievementTimeline({ achievements, className = '' }: AchievementTimelineProps) {
  return (
    <div className={`relative ${className}`}>
      {/* Вертикальная линия */}
      <div className="pointer-events-none absolute bottom-2 left-5 top-2 w-px bg-linear-to-b from-primary/60 via-border to-transparent md:left-1/2 md:-translate-x-1/2" />

      <div className="space-y-8 md:space-y-10">
        {achievements.map((achievement, index) => {
          const meta = TYPE_META[achievement.type] ?? TYPE_META.job;
          const Icon = meta.icon;
          const isLeft = index % 2 === 0;

          return (
            <div
              key={index}
              className={`relative flex items-start ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'}`}
            >
              {/* Маркер на линии */}
              <span
                className={`absolute left-5 top-6 z-10 flex h-6 w-6 -translate-x-1/2 items-center justify-center rounded-full border-2 border-background shadow-md ring-4 ring-background md:left-1/2 md:h-9 md:w-9 ${meta.dot}`}
              >
                <Icon className="h-3 w-3 text-white md:h-4 md:w-4" />
              </span>

              {/* Карточка */}
              <div
                className={`ml-12 w-[calc(100%-3rem)] md:ml-0 md:w-1/2 ${
                  isLeft ? 'md:pr-10' : 'md:pl-10'
                }`}
              >
                <Card className="group rounded-2xl border bg-card/70 shadow-sm backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-lg">
                  <CardContent className="p-5 md:p-6">
                    <div className="mb-3 flex flex-wrap items-center gap-2">
                      <Badge
                        variant="outline"
                        className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${meta.badge}`}
                      >
                        <Calendar className="mr-1 h-3 w-3" />
                        {achievement.year}
                      </Badge>
                      <Badge variant="secondary" className="rounded-full text-xs">
                        {meta.label}
                      </Badge>
                    </div>

                    <h3 className="text-lg font-semibold leading-snug md:text-xl">
                      {achievement.title}
                    </h3>
                    {achievement.company && (
                      <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
                        <Building2 className="h-3.5 w-3.5 shrink-0" />
                        {achievement.company}
                      </p>
                    )}

                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {achievement.description}
                    </p>

                    {achievement.achievements.length > 0 && (
                      <ul className="mt-4 space-y-1.5">
                        {achievement.achievements.map((ach, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2 text-sm text-muted-foreground"
                          >
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                            <span>{ach}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {achievement.quantifiedAchievements &&
                      achievement.quantifiedAchievements.length > 0 && (
                        <div className="mt-4 grid grid-cols-2 gap-2">
                          {achievement.quantifiedAchievements.map((metric, i) => (
                            <div
                              key={i}
                              className="rounded-xl border border-primary/15 bg-primary/5 px-3 py-2 text-xs font-semibold text-primary"
                            >
                              {metric}
                            </div>
                          ))}
                        </div>
                      )}

                    {achievement.technologies && achievement.technologies.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-1.5 border-t pt-3">
                        {achievement.technologies.map((tech, i) => (
                          <Badge
                            key={i}
                            variant="outline"
                            className="rounded-full border-border/60 bg-muted/40 text-[11px] font-medium"
                          >
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
