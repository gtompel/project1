'use client';
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Save, Eye } from 'lucide-react';
import { cvData, CVData } from '@/lib/cv-data';
import { generateCVHTML } from '@/lib/cv-html';
import { PersonalForm } from './cv-editor-personal';
import { SkillsForm } from './cv-editor-skills';
import { ExperienceForm } from './cv-editor-experience';
import { ProjectList } from './cv-editor-projects';

export function CVEditor() {
  const [data, setData] = useState<CVData>(cvData);

  const [showPreview, setShowPreview] = useState(false);

  const updatePersonal = (field: keyof CVData['personal'], value: string) => {
    setData((prev) => ({
      ...prev,
      personal: {
        ...prev.personal,
        [field]: value,
      },
    }));
  };

  const updateSkills = (field: keyof CVData['skills'], value: string) => {
    setData((prev) => ({
      ...prev,
      skills: {
        ...prev.skills,
        [field]: value,
      },
    }));
  };

  const addExperience = () => {
    setData((prev) => ({
      ...prev,
      experience: [
        ...prev.experience,
        {
          company: '',
          period: '',
          position: '',
          description: '',
        },
      ],
    }));
  };

  const updateExperience = (index: number, field: keyof CVData['experience'][0], value: string) => {
    setData((prev) => ({
      ...prev,
      experience: prev.experience.map((exp, i) => (i === index ? { ...exp, [field]: value } : exp)),
    }));
  };

  const removeExperience = (index: number) => {
    setData((prev) => ({
      ...prev,
      experience: prev.experience.filter((_, i) => i !== index),
    }));
  };

  const addProject = () => {
    setData((prev) => ({
      ...prev,
      projects: [...prev.projects, ''],
    }));
  };

  const updateProject = (index: number, value: string) => {
    setData((prev) => ({
      ...prev,
      projects: prev.projects.map((project, i) => (i === index ? value : project)),
    }));
  };

  const removeProject = (index: number) => {
    setData((prev) => ({
      ...prev,
      projects: prev.projects.filter((_, i) => i !== index),
    }));
  };

  const saveData = () => {
    // Здесь можно добавить логику сохранения данных
    console.log('Сохраненные данные CV:', data);
    alert('Данные CV сохранены!');
  };

  const previewCV = () => {
    setShowPreview((value) => !value);
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            Редактор данных CV
            <div className="flex gap-2">
              <Button onClick={previewCV} variant="outline" size="sm">
                <Eye className="h-4 w-4 mr-2" />
                {showPreview ? 'Редактор' : 'Предпросмотр'}
              </Button>
              <Button onClick={saveData} size="sm">
                <Save className="h-4 w-4 mr-2" />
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
