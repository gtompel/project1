'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Plus, Trash2 } from 'lucide-react';
import { DEMO_MODULES } from '@/lib/demo-modules';
import type { ProjectOverride, ProjectTechnologyOverride } from '@/lib/portfolio-content';
import { Field, ItemCard, ListActions } from './primitives';
import { joinLines, moveItem, splitLines, uid } from './utils';
import type { EditorTabProps } from './types';

const CASE_STUDY_OPTIONS = [
  { value: '', label: 'Без кейса' },
  { value: 'portalARM', label: 'Кейс: Портал АРМ' },
  { value: 'hrSystem', label: 'Кейс: HR Система' },
  { value: 'gto', label: 'Кейс: Протоколы ГТО' },
  { value: 'itsm', label: 'Кейс: ITSM Project' },
];

const LEVEL_OPTIONS: Array<{ value: ProjectTechnologyOverride['level']; label: string }> = [
  { value: 'beginner', label: 'Beginner' },
  { value: 'intermediate', label: 'Intermediate' },
  { value: 'advanced', label: 'Advanced' },
  { value: 'expert', label: 'Expert' },
];

const NO_DEMO_VALUE = '__none';

export function TabProjects({ draft, setDraft }: EditorTabProps) {
  const projects = draft.projects ?? {};
  const list = projects.list ?? [];

  const updateProjects = (
    patch: Partial<NonNullable<EditorTabProps['draft']['projects']>>,
  ) => {
    setDraft((prev) => ({ ...prev, projects: { ...(prev.projects ?? {}), ...patch } }));
  };

  const updateList = (next: ProjectOverride[]) => updateProjects({ list: next });

  const updateProject = (index: number, patch: Partial<ProjectOverride>) => {
    updateList(list.map((project, i) => (i === index ? { ...project, ...patch } : project)));
  };

  const updateTech = (
    projectIndex: number,
    techIndex: number,
    patch: Partial<ProjectTechnologyOverride>,
  ) => {
    const project = list[projectIndex];
    const technologies = (project.technologies ?? []).map((tech, i) =>
      i === techIndex ? { ...tech, ...patch } : tech,
    );
    updateProject(projectIndex, { technologies });
  };

  const addTech = (projectIndex: number) => {
    const project = list[projectIndex];
    updateProject(projectIndex, {
      technologies: [
        ...(project.technologies ?? []),
        { name: 'Новая технология', level: 'intermediate', description: '', projects: 1 },
      ],
    });
  };

  const removeTech = (projectIndex: number, techIndex: number) => {
    const project = list[projectIndex];
    updateProject(projectIndex, {
      technologies: (project.technologies ?? []).filter((_, i) => i !== techIndex),
    });
  };

  const addProject = () => {
    updateList([
      ...list,
      {
        key: uid('project'),
        title: 'Новый проект',
        description: '',
        role: '',
        duration: '',
        teamSize: '',
        impact: '',
        metrics: [],
        technologies: [],
        imageUrl: '',
        href: '',
        demoUrl: '',
        sourceUrl: '',
        caseStudyKey: '',
        projectKey: '',
      },
    ]);
  };

  return (
    <div className="space-y-5">
      <div className="rounded-xl border bg-card/60 p-4">
        <h3 className="mb-3 text-sm font-semibold">Раздел «Проекты»</h3>
        <div className="grid gap-3">
          <Field label="Заголовок раздела" htmlFor="pe-proj-title">
            <Input
              id="pe-proj-title"
              value={projects.title ?? ''}
              onChange={(e) => updateProjects({ title: e.target.value })}
            />
          </Field>
          <Field label="Описание раздела" htmlFor="pe-proj-desc">
            <Textarea
              id="pe-proj-desc"
              rows={2}
              value={projects.description ?? ''}
              onChange={(e) => updateProjects({ description: e.target.value })}
            />
          </Field>
        </div>
      </div>

      <div className="rounded-xl border bg-card/60 p-4">
        <div className="mb-3 flex items-center justify-between gap-2">
          <h3 className="text-sm font-semibold">Проекты</h3>
          <Button type="button" size="sm" onClick={addProject}>
            <Plus className="h-4 w-4" />
            Проект
          </Button>
        </div>

        <div className="space-y-3">
          {list.map((project, index) => (
            <ItemCard
              key={`${project.key ?? 'project'}-${index}`}
              title={project.title || 'Без названия'}
              hidden={project.hidden}
              badge={
                project.caseStudyKey ? (
                  <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] text-primary">
                    кейс
                  </span>
                ) : null
              }
              actions={
                <ListActions
                  index={index}
                  total={list.length}
                  hidden={project.hidden}
                  onUp={() => updateList(moveItem(list, index, -1))}
                  onDown={() => updateList(moveItem(list, index, 1))}
                  onToggleHidden={() => updateProject(index, { hidden: !project.hidden })}
                  onDelete={() => updateList(list.filter((_, i) => i !== index))}
                />
              }
            >
              <div className="grid gap-3 md:grid-cols-2">
                <Field label="Название" htmlFor={`pe-proj-name-${index}`} className="md:col-span-2">
                  <Input
                    id={`pe-proj-name-${index}`}
                    value={project.title}
                    onChange={(e) => updateProject(index, { title: e.target.value })}
                  />
                </Field>
                <Field
                  label="Описание"
                  htmlFor={`pe-proj-description-${index}`}
                  className="md:col-span-2"
                >
                  <Textarea
                    id={`pe-proj-description-${index}`}
                    rows={3}
                    value={project.description}
                    onChange={(e) => updateProject(index, { description: e.target.value })}
                  />
                </Field>
                <Field label="Роль" htmlFor={`pe-proj-role-${index}`}>
                  <Input
                    id={`pe-proj-role-${index}`}
                    value={project.role ?? ''}
                    onChange={(e) => updateProject(index, { role: e.target.value })}
                  />
                </Field>
                <Field label="Сроки" htmlFor={`pe-proj-duration-${index}`}>
                  <Input
                    id={`pe-proj-duration-${index}`}
                    value={project.duration ?? ''}
                    onChange={(e) => updateProject(index, { duration: e.target.value })}
                  />
                </Field>
                <Field label="Команда" htmlFor={`pe-proj-team-${index}`}>
                  <Input
                    id={`pe-proj-team-${index}`}
                    value={project.teamSize ?? ''}
                    onChange={(e) => updateProject(index, { teamSize: e.target.value })}
                  />
                </Field>
                <Field
                  label="Ключ проекта (key)"
                  htmlFor={`pe-proj-key-${index}`}
                  hint="hr-system / gto-system / fitportal связывают проект с демо-модулем"
                >
                  <Input
                    id={`pe-proj-key-${index}`}
                    value={project.key ?? ''}
                    onChange={(e) => updateProject(index, { key: e.target.value })}
                  />
                </Field>
                <Field
                  label="Impact (эффект)"
                  htmlFor={`pe-proj-impact-${index}`}
                  className="md:col-span-2"
                >
                  <Textarea
                    id={`pe-proj-impact-${index}`}
                    rows={2}
                    value={project.impact ?? ''}
                    onChange={(e) => updateProject(index, { impact: e.target.value })}
                  />
                </Field>
                <Field
                  label="Метрики (по одной в строке)"
                  htmlFor={`pe-proj-metrics-${index}`}
                >
                  <Textarea
                    id={`pe-proj-metrics-${index}`}
                    rows={3}
                    value={joinLines(project.metrics)}
                    onChange={(e) => updateProject(index, { metrics: splitLines(e.target.value) })}
                  />
                </Field>
                <div className="grid gap-3">
                  <Field label="Обложка (imageUrl)" htmlFor={`pe-proj-image-${index}`}>
                    <Input
                      id={`pe-proj-image-${index}`}
                      value={project.imageUrl ?? ''}
                      onChange={(e) => updateProject(index, { imageUrl: e.target.value })}
                      placeholder="/project.png"
                    />
                  </Field>
                  <Field label="Ссылка (href)" htmlFor={`pe-proj-href-${index}`}>
                    <Input
                      id={`pe-proj-href-${index}`}
                      value={project.href ?? ''}
                      onChange={(e) => updateProject(index, { href: e.target.value })}
                      placeholder="https://… или /demo/…"
                    />
                  </Field>
                  <Field label="Демо (demoUrl)" htmlFor={`pe-proj-demo-${index}`}>
                    <Input
                      id={`pe-proj-demo-${index}`}
                      value={project.demoUrl ?? ''}
                      onChange={(e) => updateProject(index, { demoUrl: e.target.value })}
                    />
                  </Field>
                  <Field label="Исходники (sourceUrl)" htmlFor={`pe-proj-source-${index}`}>
                    <Input
                      id={`pe-proj-source-${index}`}
                      value={project.sourceUrl ?? ''}
                      onChange={(e) => updateProject(index, { sourceUrl: e.target.value })}
                    />
                  </Field>
                </div>
                <Field label="Кейс (caseStudyKey)" hint="Связывает проект с подробным кейсом">
                  <Select
                    value={project.caseStudyKey || NO_DEMO_VALUE}
                    onValueChange={(value) =>
                      updateProject(index, {
                        caseStudyKey: value === NO_DEMO_VALUE ? '' : value,
                      })
                    }
                  >
                    <SelectTrigger aria-label="Кейс проекта">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {CASE_STUDY_OPTIONS.map((option) => (
                        <SelectItem
                          key={option.value || NO_DEMO_VALUE}
                          value={option.value || NO_DEMO_VALUE}
                        >
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Field>
                <Field
                  label="Демо-модуль"
                  hint="Меняет key проекта и включает бейдж живого демо"
                >
                  <Select
                    value={
                      DEMO_MODULES.find((module) => module.projectKey === project.key)?.projectKey ??
                      NO_DEMO_VALUE
                    }
                    onValueChange={(value) => {
                      if (value === NO_DEMO_VALUE) return;
                      updateProject(index, { key: value });
                    }}
                  >
                    <SelectTrigger aria-label="Демо-модуль проекта">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value={NO_DEMO_VALUE}>Не привязан</SelectItem>
                      {DEMO_MODULES.map((module) => (
                        <SelectItem key={module.id} value={module.projectKey}>
                          {module.title}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Field>
              </div>

              <div className="mt-4 rounded-lg border bg-background/40 p-3">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-muted-foreground">
                    Технологии проекта ({(project.technologies ?? []).length})
                  </span>
                  <Button type="button" variant="outline" size="sm" onClick={() => addTech(index)}>
                    <Plus className="h-3.5 w-3.5" />
                    Технология
                  </Button>
                </div>
                <div className="space-y-2">
                  {(project.technologies ?? []).map((tech, techIndex) => (
                    <div
                      key={techIndex}
                      className="grid gap-2 rounded-lg border bg-card/60 p-2 md:grid-cols-[1fr_130px_1fr_70px_32px]"
                    >
                      <Input
                        aria-label="Название технологии"
                        value={tech.name}
                        onChange={(e) => updateTech(index, techIndex, { name: e.target.value })}
                        placeholder="Название"
                      />
                      <Select
                        value={tech.level}
                        onValueChange={(value) =>
                          updateTech(index, techIndex, {
                            level: value as ProjectTechnologyOverride['level'],
                          })
                        }
                      >
                        <SelectTrigger aria-label="Уровень владения">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {LEVEL_OPTIONS.map((option) => (
                            <SelectItem key={option.value} value={option.value}>
                              {option.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <Input
                        aria-label="Описание технологии"
                        value={tech.description ?? ''}
                        onChange={(e) =>
                          updateTech(index, techIndex, { description: e.target.value })
                        }
                        placeholder="Описание"
                      />
                      <Input
                        aria-label="Количество проектов"
                        type="number"
                        min={0}
                        value={tech.projects ?? 0}
                        onChange={(e) =>
                          updateTech(index, techIndex, { projects: Number(e.target.value) })
                        }
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="h-9 w-9 text-muted-foreground hover:text-destructive"
                        onClick={() => removeTech(index, techIndex)}
                        aria-label="Удалить технологию"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  ))}
                  {(project.technologies ?? []).length === 0 ? (
                    <p className="text-xs text-muted-foreground">Технологии не добавлены.</p>
                  ) : null}
                </div>
              </div>
            </ItemCard>
          ))}
        </div>
      </div>
    </div>
  );
}
