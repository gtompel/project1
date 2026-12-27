'use client';

import React, { useState, useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Save, Eye, Loader2 } from 'lucide-react';
import { type CVData } from '@/lib/cv-data';
import { generateCVHTML } from '@/lib/cv-html';
import { PersonalForm } from '@/components/cv-editor-personal';
import { SkillsForm } from '@/components/cv-editor-skills';
import { ExperienceForm } from '@/components/cv-editor-experience';
import { ProjectList } from '@/components/cv-editor-projects';
import { useToast } from '@/hooks/use-toast';
import type { ActionResult } from '@/app/studio-x7/(protected)/actions';

type Props = {
  initialData: CVData;
  version: number;
  onSave: (data: CVData) => Promise<ActionResult>;
};

export function CvStudioEditor({ initialData, version, onSave }: Props) {
  const [data, setData] = useState<CVData>(initialData);
  const [showPreview, setShowPreview] = useState(false);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const updatePersonal = (field: keyof CVData['personal'], value: string) => {
    setData((prev) => ({ ...prev, personal: { ...prev.personal, [field]: value } }));
  };

  const updateSkills = (field: keyof CVData['skills'], value: string) => {
    setData((prev) => ({ ...prev, skills: { ...prev.skills, [field]: value } }));
  };

  const addExperience = () => {
    setData((prev) => ({
      ...prev,
      experience: [...prev.experience, { company: '', period: '', position: '', description: '' }],
    }));
  };

  const updateExperience = (index: number, field: keyof CVData['experience'][0], value: string) => {
    setData((prev) => ({
      ...prev,
      experience: prev.experience.map((exp, i) => (i === index ? { ...exp, [field]: value } : exp)),
    }));
  };

  const removeExperience = (index: number) => {
    setData((prev) => ({ ...prev, experience: prev.experience.filter((_, i) => i !== index) }));
  };

  const addProject = () => {
    setData((prev) => ({ ...prev, projects: [...prev.projects, ''] }));
  };

  const updateProject = (index: number, value: string) => {
    setData((prev) => ({
      ...prev,
      projects: prev.projects.map((project, i) => (i === index ? value : project)),
    }));
  };

  const removeProject = (index: number) => {
    setData((prev) => ({ ...prev, projects: prev.projects.filter((_, i) => i !== index) }));
  };

  const saveData = () => {
    startTransition(async () => {
      const result = await onSave(data);
      if (result.ok) {
        toast({ title: 'CV сохранён', description: `Опубликовано (версия ${version + 1})` });
      } else {
        toast({ title: 'Не удалось сохранить', description: result.error, variant: 'destructive' });
      }
    });
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6 p-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            Редактор данных CV
            <div className="flex gap-2">
              <Button onClick={() => setShowPreview((value) => !value)} variant="outline" size="sm">
                <Eye className="h-4 w-4 mr-2" />
                {showPreview ? 'Редактор' : 'Предпросмотр'}
              </Button>
              <Button onClick={saveData} size="sm" disabled={isPending}>
                {isPending ? (
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                ) : (
                  <Save className="h-4 w-4 mr-2" />
                )}
                Сохранить
              </Button>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {showPreview ? (
            <iframe
              title="Предпросмотр CV"
              className="h-[70vh] w-full rounded-md border bg-white"
              srcDoc={generateCVHTML(data)}
            />
          ) : (
            <>
              <PersonalForm data={data.personal} onChange={updatePersonal} />
              <SkillsForm data={data.skills} onChange={updateSkills} />
              <ExperienceForm
                data={data.experience}
                onChange={updateExperience}
                onAdd={addExperience}
                onRemove={removeExperience}
              />
              <ProjectList
                data={data.projects}
                onChange={updateProject}
                onAdd={addProject}
                onRemove={removeProject}
              />
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
