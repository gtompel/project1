'use client';
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CalendarDays, TrendingUp } from 'lucide-react';

interface SkillProgression {
  skill: string;
  level: number; // 1-10
  year: string;
  description: string;
}

interface SkillsProgressionChartProps {
  className?: string;
}

export function SkillsProgressionChart({ className = '' }: SkillsProgressionChartProps) {
  const skillProgression: SkillProgression[] = [
    {
      skill: 'JavaScript',
      level: 9,
      year: '2018',
      description: 'Базовое знание, работа с DOM',
    },
    {
      skill: 'React',
      level: 8,
      year: '2019',
      description: 'Создание компонентов, state management',
    },
    {
      skill: 'Node.js',
      level: 7,
      year: '2020',
      description: 'Backend API, Express, базы данных',
    },
    {
      skill: 'TypeScript',
      level: 8,
      year: '2021',
      description: 'Типизация, продвинутые возможности',
    },
    {
      skill: 'Next.js',
      level: 9,
      year: '2022',
      description: 'SSR, App Router, оптимизация',
    },
    {
      skill: 'Docker',
      level: 7,
      year: '2022',
      description: 'Контейнеризация, DevOps практики',
    },
    {
      skill: 'PostgreSQL',
      level: 8,
      year: '2023',
      description: 'Сложные запросы, оптимизация',
    },
    {
      skill: 'Nest.js',
      level: 8,
      year: '2023',
      description: 'Enterprise backend, микросервисы',
    },
  ];

  // Группируем навыки по годам
  const skillsByYear = skillProgression.reduce(
    (acc, skill) => {
      if (!acc[skill.year]) {
        acc[skill.year] = [];
      }
      acc[skill.year].push(skill);
      return acc;
    },
    {} as Record<string, SkillProgression[]>,
  );

  const getLevelLabel = (level: number) => {
    if (level >= 9) return 'Эксперт';
    if (level >= 7) return 'Продвинутый';
    if (level >= 5) return 'Средний';
    return 'Начинающий';
  };

  const sortedYears = Object.entries(skillsByYear).sort(
    ([a], [b]) => parseInt(a) - parseInt(b),
  );
  const averageLevel = Math.round(
    skillProgression.reduce((sum, skill) => sum + skill.level, 0) / skillProgression.length,
  );
  const expertSkills = skillProgression.filter((skill) => skill.level >= 8).length;
  const yearsCount = new Set(skillProgression.map((skill) => skill.year)).size;

  const summaryStats = [
    { value: skillProgression.length, label: 'Навыков освоено' },
    { value: `${averageLevel}/10`, label: 'Средний уровень' },
    { value: expertSkills, label: 'Экспертных навыков' },
    { value: yearsCount, label: 'Лет опыта' },
  ];

  return (
    <Card className={`overflow-hidden rounded-2xl border bg-card/70 shadow-sm backdrop-blur ${className}`}>
      <div className="flex items-center gap-3 border-b bg-muted/30 px-5 py-4 md:px-6">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/20">
          <TrendingUp className="h-5 w-5" />
        </span>
        <div>
          <h3 className="text-base font-semibold md:text-lg">Рост навыков со временем</h3>
          <p className="text-xs text-muted-foreground">Как развивался стек с 2018 года</p>
        </div>
      </div>
      <CardContent className="p-5 md:p-6">
        <div className="space-y-8">
          {sortedYears.map(([year, skills]) => (
            <div key={year} className="grid gap-3 md:grid-cols-[110px_1fr] md:gap-6">
              <div className="flex items-center gap-2 md:flex-col md:items-start md:pt-1">
                <span className="flex items-center gap-1.5 text-xl font-bold tracking-tight text-primary">
                  <CalendarDays className="h-4 w-4" />
                  {year}
                </span>
                <Badge variant="secondary" className="rounded-full text-[11px]">
                  {skills.length} навыков
                </Badge>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {skills.map((skill, index) => (
                  <div
                    key={index}
                    className="rounded-xl border bg-background/60 p-3.5 transition-all duration-300 hover:border-primary/30 hover:shadow-sm"
                  >
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold">{skill.skill}</span>
                      <span className="shrink-0 rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-medium text-primary">
                        {getLevelLabel(skill.level)}
                      </span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full bg-linear-to-r from-primary to-violet-500 dark:to-[#ff79c6]"
                        style={{ width: `${skill.level * 10}%` }}
                      />
                    </div>
                    <div className="mt-2 flex items-center justify-between gap-2">
                      <p className="text-xs text-muted-foreground">{skill.description}</p>
                      <span className="shrink-0 text-xs font-medium text-muted-foreground">
                        {skill.level}/10
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Итоговые показатели */}
        <div className="mt-8 grid grid-cols-2 gap-3 border-t pt-6 md:grid-cols-4">
          {summaryStats.map((stat) => (
            <div key={stat.label} className="rounded-xl border bg-muted/30 p-4 text-center">
              <div className="text-2xl font-bold text-primary">{stat.value}</div>
              <div className="mt-1 text-xs text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
