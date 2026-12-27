'use client';
import React, { useState, useRef } from 'react';
import { Card } from '@/components/ui/card';
import { ProgressiveImage } from '@/components/ui/progressive-image';
import { LiveDemoBadges } from '@/components/ui/live-demo-badges';
import { TechnologyBadge } from '@/components/ui/badge';
import { Badge } from '@/components/ui/badge';
import { ArrowUpRight, ChevronLeft, ChevronRight, Clock, User, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/components/language-provider';

export interface Project {
  title: string;
  description: string;
  technologies?: Array<{
    name: string;
    level: 'beginner' | 'intermediate' | 'advanced' | 'expert';
    description?: string;
    projects?: number;
  }>;
  imageUrl?: string;
  href?: string;
  demoUrl?: string;
  sourceUrl?: string;
  caseStudyUrl?: string;
  caseStudyData?: unknown;
  caseStudyKey?: string;
  key?: string;
  role?: string;
  duration?: string;
  teamSize?: string;
  impact?: string;
  metrics?: string[];
}

interface SwipeableProjectsProps {
  projects: Project[];
  className?: string;
  onCardClick?: (e: React.MouseEvent, project: Project) => void;
}

export function SwipeableProjects({ projects, className = '', onCardClick }: SwipeableProjectsProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [touchStart, setTouchStart] = useState<number>(0);
  const [touchEnd, setTouchEnd] = useState<number>(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const minSwipeDistance = 50;

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(0);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;

    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe && currentIndex < projects.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }

    if (isRightSwipe && currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const goToPrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const goToNext = () => {
    if (currentIndex < projects.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  return (
    <div className={`relative ${className}`}>
      {/* Desktop Grid - скрываем на мобильных */}
      <div className="hidden md:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, index) => (
          <ProjectCard key={index} project={project} onCardClick={onCardClick} />
        ))}
      </div>

      {/* Mobile Swipe Container */}
      <div
        ref={containerRef}
        className="md:hidden relative overflow-hidden"
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        <div
          className="flex transition-transform duration-300 ease-out"
          style={{
            transform: `translateX(-${currentIndex * 100}%)`,
            width: `${projects.length * 100}%`,
          }}
        >
          {projects.map((project, index) => (
            <div key={index} className="w-full shrink-0">
              <div className="px-4">
                <ProjectCard project={project} onCardClick={onCardClick} />
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Dots */}
        <div className="mt-4 flex items-center justify-center gap-1.5">
          {projects.map((project, index) => (
            <button
              key={index}
              type="button"
              aria-label={project.title}
              onClick={() => setCurrentIndex(index)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                index === currentIndex ? 'w-6 bg-primary' : 'w-1.5 bg-muted-foreground/30'
              }`}
            />
          ))}
        </div>

        {/* Navigation Arrows */}
        {currentIndex > 0 && (
          <Button
            variant="outline"
            size="icon"
            className="absolute left-2 top-1/2 h-9 w-9 -translate-y-1/2 rounded-full bg-background/90 shadow-md backdrop-blur"
            onClick={goToPrev}
            aria-label="Previous project"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
        )}

        {currentIndex < projects.length - 1 && (
          <Button
            variant="outline"
            size="icon"
            className="absolute right-2 top-1/2 h-9 w-9 -translate-y-1/2 rounded-full bg-background/90 shadow-md backdrop-blur"
            onClick={goToNext}
            aria-label="Next project"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        )}
      </div>
    </div>
  );
}

interface ProjectCardProps {
  project: Project;
  onCardClick?: (e: React.MouseEvent, project: Project) => void;
}

function ProjectCard({ project, onCardClick }: ProjectCardProps) {
  const { translations } = useLanguage();
  const labels = translations.projects.cardLabels;
  const {
    title,
    description,
    technologies = [],
    imageUrl,
    href,
    demoUrl,
    sourceUrl,
    caseStudyUrl,
    caseStudyData,
    role,
    duration,
    teamSize,
    impact,
    metrics,
    key: projectKey
  } = project;
  
  const handleProjectClick = (e: React.MouseEvent) => {
    const target = e.target as HTMLElement;
    // Игнорировать клики по badge demo/source (не вызывать onCardClick для них)
    if (
      target.closest('.badge-demo') ||
      target.closest('.badge-source')
    ) {
      return;
    }
    if (onCardClick) {
      onCardClick(e, project);
    }
  };

  return (
    <Card
      className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border bg-card/70 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl ${
        caseStudyData ? 'cursor-pointer' : ''
      }`}
      data-case-study={caseStudyData ? 'true' : 'false'}
      data-project-title={title}
      data-project-key={project.caseStudyKey}
      onClick={handleProjectClick}
    >
      {/* Обложка проекта */}
      {caseStudyData ? (
        <div className="relative aspect-video w-full overflow-hidden bg-muted">
          <ProgressiveImage
            src={imageUrl || '/placeholder.svg'}
            alt={title}
            width={400}
            height={200}
            priority={true}
            className="h-full w-full transition-transform duration-500 group-hover:scale-105"
          />
          <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-background/80 via-background/10 to-transparent" />
        </div>
      ) : (
        <a
          href={href}
          target={href?.startsWith('/') ? undefined : '_blank'}
          rel={href?.startsWith('/') ? undefined : 'noopener noreferrer'}
          className="relative block aspect-video w-full shrink-0 overflow-hidden bg-muted focus:outline-none"
        >
          <ProgressiveImage
            src={imageUrl || '/placeholder.svg'}
            alt={title}
            width={400}
            height={200}
            priority={true}
            className="h-full w-full transition-transform duration-500 group-hover:scale-105"
          />
          <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-background/80 via-background/10 to-transparent" />
        </a>
      )}

      <div className="flex flex-1 flex-col p-5 md:p-6">
        {/* Live Demo Badges — добавляем className для поиска и предотвращения клика */}
        <div className="mb-3">
          <LiveDemoBadges
            demoUrl={demoUrl}
            sourceUrl={sourceUrl}
            caseStudyUrl={caseStudyUrl}
            projectKey={projectKey}
            classNameBadgeDemo="badge-demo"
            classNameBadgeSource="badge-source"
          />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="mb-3 text-lg font-semibold leading-tight md:text-xl">
            {caseStudyData ? (
              <span className="block cursor-pointer transition-colors group-hover:text-primary">
                {title}
              </span>
            ) : (
              <a
                href={href}
                target={href?.startsWith('/') ? undefined : '_blank'}
                rel={href?.startsWith('/') ? undefined : 'noopener noreferrer'}
                className="block transition-colors group-hover:text-primary"
              >
                {title}
              </a>
            )}
          </h3>
          {/* Роль, сроки, команда */}
          {(role || duration || teamSize) && (
            <div className="mb-3 flex flex-wrap gap-1.5 text-xs text-muted-foreground">
              {role && (
                <span className="inline-flex items-center gap-1.5 rounded-full border bg-muted/40 px-2.5 py-1">
                  <User className="h-3 w-3 shrink-0" />
                  <span className="font-medium text-foreground/80">
                    {labels.role}: {role}
                  </span>
                </span>
              )}
              {duration && (
                <span className="inline-flex items-center gap-1.5 rounded-full border bg-muted/40 px-2.5 py-1">
                  <Clock className="h-3 w-3 shrink-0" />
                  {duration}
                </span>
              )}
              {teamSize && (
                <span className="inline-flex items-center gap-1.5 rounded-full border bg-muted/40 px-2.5 py-1">
                  <Users className="h-3 w-3 shrink-0" />
                  {teamSize}
                </span>
              )}
            </div>
          )}

          {impact && (
            <div className="mb-3 rounded-xl border-l-2 border-primary bg-primary/5 p-3">
              <p className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-primary">
                {labels.impact}
              </p>
              <p className="text-xs leading-relaxed text-muted-foreground md:text-sm">{impact}</p>
            </div>
          )}

          {metrics && metrics.length > 0 && (
            <div className="mb-3 flex flex-wrap gap-1.5">
              {metrics.map((metric: string, index: number) => (
                <Badge
                  key={index}
                  variant="secondary"
                  className="rounded-full border-primary/20 bg-primary/10 px-2.5 py-0.5 text-[11px] text-primary"
                >
                  {metric}
                </Badge>
              ))}
            </div>
          )}

          <p className="mb-4 flex-1 text-sm leading-relaxed text-muted-foreground">{description}</p>
        </div>

        <div className="mt-auto space-y-3">
          {/* Технологии */}
          <div className="flex flex-wrap gap-1.5">
            {technologies
              .slice(0, 6)
              .map(
                (
                  tech: {
                    name: string;
                    level: 'beginner' | 'intermediate' | 'advanced' | 'expert';
                    description?: string;
                    projects?: number;
                  },
                  i: number,
                ) => (
                  <TechnologyBadge
                    key={i}
                    technology={tech.name}
                    level={tech.level}
                    description={tech.description}
                    projects={tech.projects || 1}
                    variant="secondary"
                  />
                ),
              )}
            {technologies.length > 6 && (
              <Badge variant="outline" className="rounded-full text-xs">
                +{technologies.length - 6}
              </Badge>
            )}
          </div>
          {caseStudyData ? (
            <div className="flex items-center justify-between border-t pt-3 text-xs font-medium text-primary">
              {labels.caseStudyHint}
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </div>
          ) : null}
        </div>
      </div>
    </Card>
  );
}
