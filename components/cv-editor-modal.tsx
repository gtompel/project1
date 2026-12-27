'use client';
import React, { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Plus, Trash2, Save, Eye, Pencil } from 'lucide-react';
import { cvData, CVData } from '@/lib/cv-data';
import { generateCVHTML } from '@/lib/cv-html';

const CV_STORAGE_KEY = 'portfolio-cv-data';

interface CVEditorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

function readStoredCV(): CVData {
  if (typeof window === 'undefined') return cvData;
  try {
    const raw = window.localStorage.getItem(CV_STORAGE_KEY);
    return raw ? ({ ...cvData, ...JSON.parse(raw) } as CVData) : cvData;
  } catch {
    return cvData;
  }
}

export function CVEditorModal({ isOpen, onClose }: CVEditorModalProps) {
  const [data, setData] = useState<CVData>(cvData);
  const [showPreview, setShowPreview] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    // Отложенный setState, чтобы не вызывать синхронно в теле effect
    queueMicrotask(() => {
      setData(readStoredCV());
      setShowPreview(false);
    });
  }, [isOpen]);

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
    window.localStorage.setItem(CV_STORAGE_KEY, JSON.stringify(data));
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between gap-3 pr-8">
            Редактор данных CV
            <div className="flex gap-2">
              <Button onClick={() => setShowPreview((value) => !value)} variant="outline" size="sm">
                {showPreview ? <Pencil className="h-4 w-4 mr-2" /> : <Eye className="h-4 w-4 mr-2" />}
                {showPreview ? 'Редактор' : 'Предпросмотр'}
              </Button>
              <Button onClick={saveData} size="sm">
                <Save className="h-4 w-4 mr-2" />
                Сохранить
              </Button>
            </div>
          </DialogTitle>
          <DialogDescription>
            Редактируйте свои личные данные, навыки, опыт работы и проекты для резюме
          </DialogDescription>
        </DialogHeader>

        {showPreview ? (
          <iframe
            title="Предпросмотр CV"
            className="mt-4 h-[70vh] w-full rounded-md border bg-white"
            srcDoc={generateCVHTML(data)}
          />
        ) : (
          <div className="space-y-6 mt-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Личные данные</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">Имя</Label>
                    <Input
                      id="name"
                      value={data.personal.name}
                      onChange={(e) => updatePersonal('name', e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="title">Должность</Label>
                    <Input
                      id="title"
                      value={data.personal.title}
                      onChange={(e) => updatePersonal('title', e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      value={data.personal.email}
                      onChange={(e) => updatePersonal('email', e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="github">GitHub</Label>
                    <Input
                      id="github"
                      value={data.personal.github}
                      onChange={(e) => updatePersonal('github', e.target.value)}
                    />
                  </div>
                  <div className="md:col-span-2">
                    <Label htmlFor="telegram">Telegram</Label>
                    <Input
                      id="telegram"
                      value={data.personal.telegram}
                      onChange={(e) => updatePersonal('telegram', e.target.value)}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Технические навыки</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="frontend">Frontend</Label>
                    <Input
                      id="frontend"
                      value={data.skills.frontend}
                      onChange={(e) => updateSkills('frontend', e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="backend">Backend</Label>
                    <Input
                      id="backend"
                      value={data.skills.backend}
                      onChange={(e) => updateSkills('backend', e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="devops">DevOps</Label>
                    <Input
                      id="devops"
                      value={data.skills.devops}
                      onChange={(e) => updateSkills('devops', e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="additional">Дополнительно</Label>
                    <Input
                      id="additional"
                      value={data.skills.additional}
                      onChange={(e) => updateSkills('additional', e.target.value)}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center justify-between">
                  Опыт работы
                  <Button onClick={addExperience} size="sm">
                    <Plus className="h-4 w-4 mr-2" />
                    Добавить опыт
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {data.experience.map((exp, index) => (
                  <Card key={index}>
                    <CardContent className="p-4">
                      <div className="flex justify-between items-start mb-3">
                        <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-3">
                          <Input
                            placeholder="Компания"
                            value={exp.company}
                            onChange={(e) => updateExperience(index, 'company', e.target.value)}
                          />
                          <Input
                            placeholder="Период"
                            value={exp.period}
                            onChange={(e) => updateExperience(index, 'period', e.target.value)}
                          />
                          <Input
                            placeholder="Должность"
                            value={exp.position}
                            onChange={(e) => updateExperience(index, 'position', e.target.value)}
                          />
                        </div>
                        <Button
                          onClick={() => removeExperience(index)}
                          variant="outline"
                          size="sm"
                          className="ml-2"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                      <Textarea
                        placeholder="Описание"
                        value={exp.description}
                        onChange={(e) => updateExperience(index, 'description', e.target.value)}
                        rows={2}
                      />
                    </CardContent>
                  </Card>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center justify-between">
                  Ключевые проекты
                  <Button onClick={addProject} size="sm">
                    <Plus className="h-4 w-4 mr-2" />
                    Добавить проект
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {data.projects.map((project, index) => (
                  <div key={index} className="flex gap-3">
                    <Input
                      placeholder="Название проекта"
                      value={project}
                      onChange={(e) => updateProject(index, e.target.value)}
                      className="flex-1"
                    />
                    <Button onClick={() => removeProject(index)} variant="outline" size="sm">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
