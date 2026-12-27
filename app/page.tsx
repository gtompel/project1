'use client';

// === ИМПОРТЫ ===
import React, { useState } from 'react';
import Link from 'next/link';

// UI-компоненты
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

// Иконки (Lucide React)
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Briefcase,

  Clock,
  Code,
  Database,
  FileCode,
  Globe,
  Languages,
  Layers,
  Mail,
  MapPin,
  Menu,
  MessageSquare,
  Send,
  Server,
  Sparkles,
  Star,
  Terminal,
} from 'lucide-react';

// Кастомные компоненты
import { ThemeToggle } from '@/components/theme-toggle'; // Переключатель темы
import { LiveDev } from '@/components/live-dev'; // Кнопка "Live Dev" (только в dev-режиме)
import { QuickActionsBar } from '@/components/ui/quick-actions-bar';
import { CVEditorModal } from '@/components/cv-editor-modal'; // Модальное окно редактора CV
import { CaseStudyModal } from '@/components/case-study-modal'; // Модальное окно с кейсом
import { PortfolioEditorModal } from '@/components/portfolio-editor-modal';
import {
  applyPortfolioOverrides,
  createPortfolioSnapshot,
  DEFAULT_SECTION_ORDER,
  readPortfolioOverrides,
  type PortfolioOverrides,
  type SectionId,
} from '@/lib/portfolio-content';
import { AchievementTimeline, Achievement } from '@/components/ui/achievement-timeline';
import { CollapsibleSection } from '@/components/ui/collapsible-section';
import { SkillsProgressionChart } from '@/components/ui/skills-progression-chart';
import { SwipeableProjects, type Project } from '@/components/ui/swipeable-projects';
import { Testimonials } from '@/components/ui/testimonials';
import { GradientIcon } from '@/components/ui/gradient-icon';
import { Github } from '@/components/icons/github';

// Radix UI + UI-kit
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';

// Хуки
import { useToast } from '@/hooks/use-toast';
import { useInView } from '@/hooks/use-in-view'; // Проверка видимости элемента
import { useScrollSection } from '@/hooks/use-scroll-section'; // Определение активной секции при скролле
import { useScrollReveal } from '@/hooks/use-scroll-reveal'; // Анимация появления при скролле

// Данные
import { portalARMCaseStudy, hrSystemCaseStudy, gtoCaseStudy, itsmCaseStudy } from '@/lib/case-study-data';

// Локализация
import { LanguageSwitcher } from '@/components/language-switcher';
import { useLanguage } from '@/components/language-provider';
import { cn } from '@/lib/utils';

// === ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ ===

/**
 * Глубокая клонирование объекта для безопасного использования в useMemo.
 * Используется, чтобы избежать мутаций трансляций.
 */
const cloneTranslations = <T,>(data: T): T => {
  if (typeof structuredClone === 'function') {
    return structuredClone(data);
  }
  return JSON.parse(JSON.stringify(data));
};

// Типы для кейсов
type CaseStudyKey = 'portalARM' | 'hrSystem' | 'gto' | 'itsm';

/**
 * Карта соответствия ключей кейсов и их данных.
 * Используется при открытии модального окна с деталями проекта.
 */
const CASE_STUDY_MAP: Record<
  CaseStudyKey,
  typeof portalARMCaseStudy | typeof hrSystemCaseStudy | typeof gtoCaseStudy | typeof itsmCaseStudy
> = {
  portalARM: portalARMCaseStudy,
  hrSystem: hrSystemCaseStudy,
  gto: gtoCaseStudy,
  itsm: itsmCaseStudy,
};

/**
 * Соответствие ключей иконок для секции "Обо мне".
 */
const ABOUT_ICON_MAP = {
  code: Code,
  briefcase: Briefcase,
  globe: Globe,
} as const;

/**
 * Соответствие иконок для контактных ссылок.
 */
const CONTACT_ICON_MAP = {
  mail: Mail,
  send: Send,
  github: Github,
} as const;

/**
 * Соответствие иконок категорий навыков.
 */
const SKILLS_ICON_MAP = {
  frontend: Globe,
  backend: Server,
  devops: Database,
} as const;

/**
 * Иконки для карточек "Ключевые показатели".
 */
const SUMMARY_ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  years: Clock,
  projects: FileCode,
  technologies: Layers,
  english: Languages,
  relocation: MapPin,
};

/**
 * Единый заголовок секции: градиентная иконка, заголовок и описание.
 */
function SectionHeading({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description?: string;
}) {
  return (
    <div className="flex flex-col items-center space-y-4 text-center">
      <GradientIcon size={52} padding={10}>
        {icon}
      </GradientIcon>
      <h2 className="text-3xl font-bold tracking-tight md:text-4xl">{title}</h2>
      {description ? (
        <p className="max-w-175 text-muted-foreground md:text-lg">{description}</p>
      ) : null}
    </div>
  );
}

// === ОСНОВНОЙ КОМПОНЕНТ ===
export default function Home() {
  // --- ЛОКАЛИЗАЦИЯ ---
  const { translations: rawTranslations } = useLanguage();

  // --- СОСТОЯНИЯ МОДАЛЬНЫХ ОКОН ---
  const [isCVEditorOpen, setIsCVEditorOpen] = useState(false);
  const [isPortfolioEditorOpen, setIsPortfolioEditorOpen] = useState(false);
  const [portfolioOverrides, setPortfolioOverrides] = useState<PortfolioOverrides>({});

  // Переводы с применёнными правками из dev-редактора
  const translations = React.useMemo(
    () => applyPortfolioOverrides(cloneTranslations(rawTranslations), portfolioOverrides),
    [rawTranslations, portfolioOverrides],
  );
  const [isCaseStudyOpen, setIsCaseStudyOpen] = useState(false);
  const [currentCaseStudy, setCurrentCaseStudy] = useState<
    (typeof CASE_STUDY_MAP)[CaseStudyKey] | null
  >(null);

  // --- ИНДИКАТОР ПРОГРЕССА СКРОЛЛА (для header-линии) ---
  const [scrollProgress, setScrollProgress] = useState(0);

  // --- TOAST-УВЕДОМЛЕНИЯ ---
  const { toast } = useToast();

  // --- РЕФЫ ДЛЯ АНИМАЦИЙ И СКРОЛЛА ---
  const statsRef = React.useRef<HTMLDivElement | null>(null);
  const isStatsInView = useInView(statsRef as React.RefObject<HTMLElement>, {
    threshold: 0.5, // Анимация запустится, когда 50% блока окажется в поле зрения
  });

  // --- ОПРЕДЕЛЕНИЕ АКТИВНОЙ СЕКЦИИ НАВИГАЦИИ ---
  const activeSection = useScrollSection();

  // --- СЧЁТЧИКИ ДЛЯ АНИМИРОВАННЫХ ЧИСЕЛ ---
  const [counters, setCounters] = useState({
    years: 0,
    projects: 0,
    technologies: 0,
  });

  // --- СОСТОЯНИЕ ОТПРАВКИ ФОРМЫ ---
  const [isSubmitting, setIsSubmitting] = useState(false);



  // --- ГИДРАТАЦИЯ (для корректной работы localStorage на клиенте) ---
  const [isHydrated, setIsHydrated] = useState(false);

  // --- ПОДГОТОВКА ДАННЫХ ИЗ ТРАНСЛЯЦИЙ (уже с применёнными правками) ---
  const navItems = Array.isArray(translations.nav.items) ? translations.nav.items : [];
  const skipLinks = Array.isArray(translations.header.skipLinks)
    ? translations.header.skipLinks
    : [];
  const topTechnologies = translations.summary.topTechnologies;
  const aboutCards = translations.about.cards;
  const skillsCategories = translations.skills.categories;
  const skillsDescription = translations.skills.description;
  const summaryCards = translations.summary.cards;
  const targetYears = portfolioOverrides.stats?.years ?? new Date().getFullYear() - 2018;
  const targetProjects = portfolioOverrides.stats?.projects ?? 3;
  const targetTechnologies = portfolioOverrides.stats?.technologies ?? 13;
  const timeline = translations.experience.timeline as Achievement[];
  const projectCards = translations.projects.list.map((project) => ({
    ...project,
    caseStudyData: project.caseStudyKey
      ? CASE_STUDY_MAP[project.caseStudyKey as CaseStudyKey]
      : undefined,
  }));
  const testimonialsData = translations.testimonials.items;
  const contactLinks = translations.contact.links;

  // Порядок и видимость секций задаются dev-редактором
  const sectionOrder = React.useMemo<SectionId[]>(() => {
    const order = portfolioOverrides.sectionOrder ?? DEFAULT_SECTION_ORDER;
    const known = order.filter((id) => DEFAULT_SECTION_ORDER.includes(id));
    const missing = DEFAULT_SECTION_ORDER.filter((id) => !known.includes(id));
    return [...known, ...missing];
  }, [portfolioOverrides.sectionOrder]);
  const hiddenSections = React.useMemo(
    () => new Set<SectionId>(portfolioOverrides.hiddenSections ?? []),
    [portfolioOverrides.hiddenSections],
  );
  // Видимость отзывов управляется тем же hiddenSections, что и в редакторе
  const isTestimonialsVisible = !hiddenSections.has('testimonials');

  // Полный снимок текущего состояния для редактора
  const editorInitialValue = React.useMemo(
    () =>
      createPortfolioSnapshot(
        translations,
        {
          years: targetYears,
          projects: targetProjects,
          technologies: targetTechnologies,
        },
        {
          sectionOrder,
          hiddenSections: Array.from(hiddenSections),
        },
      ),
    [translations, targetYears, targetProjects, targetTechnologies, sectionOrder, hiddenSections],
  );

  // --- ЭФФЕКТЫ ---

  /**
   * Инициализация состояний после гидратации (чтобы не было ошибок SSR).
   */
  React.useEffect(() => {
    queueMicrotask(() => {
      setIsHydrated(true);
      if (process.env.NODE_ENV === 'development') {
        setPortfolioOverrides(readPortfolioOverrides() ?? {});
      }
    });
  }, []);

  /**
   * Настройка анимаций появления для каждой секции.
   */
  const aboutReveal = useScrollReveal({ threshold: 0.2 });
  const skillsReveal = useScrollReveal({ threshold: 0.2 });
  const experienceReveal = useScrollReveal({ threshold: 0.2 });
  const projectsReveal = useScrollReveal({ threshold: 0.2 });
  const testimonialsReveal = useScrollReveal({ threshold: 0.2 });
  const contactReveal = useScrollReveal({ threshold: 0.2 });
  const aboutVisible = aboutReveal.isVisible;
  const skillsVisible = skillsReveal.isVisible;
  const experienceVisible = experienceReveal.isVisible;
  const projectsVisible = projectsReveal.isVisible;
  const testimonialsVisible = testimonialsReveal.isVisible;
  const contactVisible = contactReveal.isVisible;

  /**
   * Обработчик клика по карточкам проектов для открытия модального окна с кейсом.
   */
  const handleCaseStudyClick = (e: React.MouseEvent) => {
    const target = e.target as HTMLElement;
    if (target.closest('a, button, input, textarea, select, [data-prevent-card-click]')) {
      return;
    }
    const card = target.closest('[data-case-study="true"]') as HTMLElement | null;
    if (card) {
      const key = card.getAttribute('data-project-key') as CaseStudyKey | null;
      if (key && CASE_STUDY_MAP[key]) {
        setCurrentCaseStudy(CASE_STUDY_MAP[key]);
        setIsCaseStudyOpen(true);
      }
    }
  };

  /**
   * Обновление прогресса скролла для анимированной линии в шапке.
   */
  React.useEffect(() => {
    const handleScroll = () => {
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      const scrollTop = window.scrollY;
      const progress = (scrollTop / (documentHeight - windowHeight)) * 100;
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  /**
   * Анимация счётчиков при попадании в поле зрения.
   */
  React.useEffect(() => {
    if (!isStatsInView) return;

    const duration = 2000;
    const steps = 60;
    const stepTime = duration / steps;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);

      setCounters({
        years: Math.floor(targetYears * easeOutQuart),
        projects: Math.floor(targetProjects * easeOutQuart),
        technologies: Math.floor(targetTechnologies * easeOutQuart),
      });

      if (currentStep >= steps) {
        clearInterval(timer);
        setCounters({
          years: targetYears,
          projects: targetProjects,
          technologies: targetTechnologies,
        });
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isStatsInView, targetYears, targetProjects, targetTechnologies]);

  /**
   * Обработка отправки формы обратной связи.
   */
  const handleContactSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    const form = e.currentTarget;
    const formData = new FormData(form);
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const message = formData.get('message') as string;

    if (!name || !email || !message) {
      toast({
        title: translations.contact.toast.missingFieldsTitle,
        description: translations.contact.toast.missingFieldsDescription,
        variant: 'destructive',
      });
      return;
    }

    setIsSubmitting(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));

      const mailtoLink = `mailto:quimpik@yandex.ru?subject=${
        translations.contact.mailSubjectPrefix
      } ${encodeURIComponent(name)}&body=${encodeURIComponent(
        `${message}\n\n${translations.contact.mailSubjectPrefix}: ${email}`,
      )}`;
      window.location.href = mailtoLink;

      toast({
        title: translations.contact.toast.successTitle,
        description: translations.contact.toast.successDescription,
      });

      form.reset();
    } catch {
      toast({
        title: translations.contact.toast.errorTitle,
        description: translations.contact.toast.errorDescription,
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  /**
   * Глобальные горячие клавиши:
   * - Ctrl/Cmd + 1..5: навигация по секциям
   * - Ctrl/Cmd + h: вверх
   * - Ctrl/Cmd + e: открыть редактор CV
   * - Ctrl/Cmd + d: скачать CV
   * - Стрелки вверх/вниз: переход между секциями
   */
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey) {
        switch (e.key) {
          case '1':
            e.preventDefault();
            document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
            break;
          case '2':
            e.preventDefault();
            document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' });
            break;
          case '3':
            e.preventDefault();
            document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' });
            break;
          case '4':
            e.preventDefault();
            document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
            break;
          case '5':
            e.preventDefault();
            document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
            break;
          case 'h':
          case 'Home':
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
            break;
          case 'e':
            e.preventDefault();
            setIsCVEditorOpen(true);
            break;
          case 'd':
            e.preventDefault();
            const cvButton = document.querySelector('[data-cv-download]') as HTMLButtonElement;
            cvButton?.click();
            break;
        }
      }

      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        const sections = ['about', 'skills', 'experience', 'projects', 'contact'];
        const currentSection = sections.find((section) => {
          const element = document.getElementById(section);
          if (element) {
            const rect = element.getBoundingClientRect();
            return rect.top <= 100 && rect.bottom >= 100;
          }
          return false;
        });

        if (currentSection) {
          const currentIndex = sections.indexOf(currentSection);
          let nextIndex;

          if (e.key === 'ArrowDown') {
            nextIndex = Math.min(currentIndex + 1, sections.length - 1);
          } else {
            nextIndex = Math.max(currentIndex - 1, 0);
          }

          document.getElementById(sections[nextIndex])?.scrollIntoView({ behavior: 'smooth' });
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  /**
   * Вспомогательная функция для рендеринга значений в блоке "Ключевые показатели".
   */
  const renderSummaryValue = (key: string) => {
    const card = summaryCards.find((item) => item.key === key);
    if (!card) return '';
    if (card.value) return card.value;

    let value = '';
    switch (key) {
      case 'years':
        value = `${counters.years}`;
        break;
      case 'projects':
        value = `${counters.projects}`;
        break;
      case 'technologies':
        value = `${counters.technologies}`;
        break;
      default:
        value = '';
    }

    return `${value}${card.suffix ?? ''}`;
  };

  // --- СЕКЦИИ (порядок и видимость управляются dev-редактором) ---
  const sectionNodes: Record<SectionId, React.ReactNode> = {
    about: (
      <section
        id="about"
        ref={aboutReveal.elementRef}
        className={`container py-10 md:py-16 transition-all duration-1000 ${
          aboutVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <CollapsibleSection title={translations.about.sectionTitle} className="space-y-10">
          <SectionHeading
            icon={<Code className="h-5 w-5 text-primary" />}
            title={translations.about.sectionTitle}
          />
          <div className="grid gap-5 md:grid-cols-3">
            {aboutCards.map((card) => {
              const Icon = ABOUT_ICON_MAP[card.icon as keyof typeof ABOUT_ICON_MAP] ?? Code;
              return (
                <Card
                  key={card.title}
                  className="group relative overflow-hidden rounded-2xl border bg-card/70 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg"
                >
                  <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-primary/10 blur-2xl" />
                  <div className="relative">
                    <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-linear-to-br from-primary/15 to-violet-500/10 text-primary ring-1 ring-primary/20 transition-transform duration-300 group-hover:scale-105">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mb-2 text-lg font-semibold">{card.title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {card.description}
                    </p>
                  </div>
                </Card>
              );
            })}
          </div>
        </CollapsibleSection>
      </section>
    ),

    skills: (
      <section
        id="skills"
        ref={skillsReveal.elementRef}
        className={`container py-10 md:py-16 transition-all duration-1000 ${
          skillsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <CollapsibleSection title={translations.skills.sectionTitle} className="space-y-10">
          <SectionHeading
            icon={<Code className="h-5 w-5 text-primary" />}
            title={translations.skills.sectionTitle}
            description={skillsDescription}
          />
          <div className="grid gap-5 md:grid-cols-3">
            {skillsCategories.map((category) => {
              const iconKey = category.icon as keyof typeof SKILLS_ICON_MAP | undefined;
              const fallbackKey =
                category.title === 'Frontend'
                  ? 'frontend'
                  : category.title === 'Backend'
                    ? 'backend'
                    : 'devops';
              const CategoryIcon =
                (iconKey ? SKILLS_ICON_MAP[iconKey] : undefined) ?? SKILLS_ICON_MAP[fallbackKey];
              return (
                <Card
                  key={category.title}
                  className="group rounded-2xl border bg-card/70 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg"
                >
                  <CardContent className="p-6">
                    <div className="mb-5 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/20 transition-transform duration-300 group-hover:scale-105">
                          <CategoryIcon className="h-5 w-5" />
                        </span>
                        <h3 className="text-lg font-semibold">{category.title}</h3>
                      </div>
                      <Badge variant="secondary" className="rounded-full text-xs">
                        {category.items.length}
                      </Badge>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {category.items.map((item) => (
                        <Badge
                          key={item}
                          variant="secondary"
                          className="rounded-full border border-border/60 bg-muted/60 px-2.5 py-1 text-xs font-medium transition-colors hover:bg-primary/10 hover:text-primary"
                        >
                          {item}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <SkillsProgressionChart />
        </CollapsibleSection>
      </section>
    ),

    experience: (
      <section
        id="experience"
        ref={experienceReveal.elementRef}
        className={`container py-10 md:py-16 transition-all duration-1000 ${
          experienceVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <CollapsibleSection title={translations.experience.sectionTitle} className="space-y-10">
          <SectionHeading
            icon={<Briefcase className="h-5 w-5 text-primary" />}
            title={translations.experience.sectionTitle}
            description={translations.experience.description}
          />

          <AchievementTimeline achievements={timeline} />
        </CollapsibleSection>
      </section>
    ),

    projects: (
      <section
        id="projects"
        ref={projectsReveal.elementRef}
        className={`container py-10 md:py-16 transition-all duration-1000 ${
          projectsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <CollapsibleSection title={translations.projects.sectionTitle} className="space-y-10">
          <SectionHeading
            icon={<FileCode className="h-5 w-5 text-primary" />}
            title={translations.projects.sectionTitle}
            description={translations.projects.description}
          />

          <SwipeableProjects
            projects={projectCards as Project[]}
            className="your-class"
            onCardClick={handleCaseStudyClick}
          />
        </CollapsibleSection>
      </section>
    ),

    testimonials:
      isHydrated && isTestimonialsVisible ? (
        <section
          id="testimonials"
          ref={testimonialsReveal.elementRef}
          className={`container py-10 md:py-16 transition-all duration-1000 ${
            testimonialsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <CollapsibleSection title={translations.testimonials.sectionTitle} className="space-y-10">
            <SectionHeading
              icon={<Star className="h-5 w-5 text-primary" />}
              title={translations.testimonials.sectionTitle}
              description={translations.testimonials.description}
            />

            <Testimonials testimonials={testimonialsData} />
          </CollapsibleSection>
        </section>
      ) : null,

    contact: (
      <section
        id="contact"
        ref={contactReveal.elementRef}
        className={`container py-10 md:py-16 transition-all duration-1000 ${
          contactVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <CollapsibleSection title={translations.contact.sectionTitle} className="space-y-10">
          <SectionHeading
            icon={<MessageSquare className="h-5 w-5 text-primary" />}
            title={translations.contact.sectionTitle}
            description={translations.contact.description}
          />

          <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-[0.9fr_1.1fr]">
            <div className="flex flex-col gap-3">
              {contactLinks.map((link) => {
                const Icon =
                  CONTACT_ICON_MAP[link.icon as keyof typeof CONTACT_ICON_MAP] ?? Mail;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 rounded-2xl border bg-card/70 p-4 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-105">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs text-muted-foreground">{link.label}</span>
                      <span className="block truncate text-sm font-medium transition-colors group-hover:text-primary">
                        {link.value}
                      </span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                  </a>
                );
              })}
            </div>

            <Card className="rounded-2xl border bg-card/70 shadow-sm">
              <CardContent className="p-6">
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div className="grid gap-2">
                    <label htmlFor="name" className="text-sm font-medium">
                      {translations.contact.form.nameLabel}
                    </label>
                    <input
                      id="name"
                      name="name"
                      required
                      className="flex h-11 w-full rounded-xl border border-input bg-background/70 px-3.5 py-2 text-sm ring-offset-background placeholder:text-muted-foreground transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                      placeholder={translations.contact.form.namePlaceholder}
                      autoComplete="name"
                    />
                  </div>
                  <div className="grid gap-2">
                    <label htmlFor="email" className="text-sm font-medium">
                      {translations.contact.form.emailLabel}
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      className="flex h-11 w-full rounded-xl border border-input bg-background/70 px-3.5 py-2 text-sm ring-offset-background placeholder:text-muted-foreground transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                      placeholder={translations.contact.form.emailPlaceholder}
                      autoComplete="email"
                    />
                  </div>
                  <div className="grid gap-2">
                    <label htmlFor="message" className="text-sm font-medium">
                      {translations.contact.form.messageLabel}
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      className="flex min-h-32 w-full resize-none rounded-xl border border-input bg-background/70 px-3.5 py-3 text-sm ring-offset-background placeholder:text-muted-foreground transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                      placeholder={translations.contact.form.messagePlaceholder}
                    />
                  </div>
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="h-11 w-full rounded-xl bg-linear-to-r from-primary to-violet-500 dark:to-[#ff79c6] shadow-lg shadow-primary/20 transition-all duration-300 hover:brightness-110 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="mr-2">{translations.contact.form.buttonLoading}</span>
                        <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                      </>
                    ) : (
                      translations.contact.form.buttonIdle
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </CollapsibleSection>
      </section>
    ),
  };

  // --- ОСНОВНОЙ РЕНДЕР ---

  return (
    <div className="min-h-screen bg-background" onClick={handleCaseStudyClick}>
      {/* Скрытые ссылки для скринридеров (skip links) */}
      <div className="sr-only focus-within:not-sr-only focus-within:absolute focus-within:top-0 focus-within:left-0 focus-within:z-50">
        {skipLinks
          .filter((link) => !hiddenSections.has(link.href.replace(/^#/, '') as SectionId))
          .map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="bg-primary text-primary-foreground px-4 py-2 rounded-md m-2 focus:outline-none focus:ring-2 focus:ring-ring"
            >
              {link.label}
            </a>
          ))}
      </div>

      {/* ШАПКА САЙТА */}
      <header className="sticky top-0 z-40 w-full border-b border-border/60 bg-background/70 backdrop-blur-xl supports-backdrop-filter:bg-background/60">
        {/* Анимированная линия прогресса */}
        <div
          className="absolute inset-x-0 bottom-0 h-0.5 bg-linear-to-r from-primary via-sky-400 to-violet-500 transition-[width] duration-150 dark:via-[#8be9fd] dark:to-[#ff79c6]"
          style={{ width: `${scrollProgress}%` }}
        />
        <div className="container flex h-16 items-center gap-4">
          {/* Логотип */}
          <Link
            className="group flex shrink-0 items-center gap-2.5 font-bold"
            href="/"
            aria-label={translations.header.logo}
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-linear-to-br from-primary to-violet-500 dark:to-[#ff79c6] text-primary-foreground shadow-lg shadow-primary/25 transition-transform duration-200 group-hover:scale-105">
              <Code className="h-5 w-5" />
            </span>
            <span className="hidden text-base tracking-tight sm:inline">
              {translations.header.logo}
            </span>
          </Link>

          {/* Навигация (десктоп) */}
          <nav className="ml-2 hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <a
                key={item.id}
                className={cn(
                  'flex min-h-11 items-center rounded-full px-3.5 py-2 text-sm font-medium transition-colors',
                  activeSection === item.id
                    ? 'bg-primary/10 text-primary'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                )}
                href={`#${item.id}`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Правый блок: язык/тема + бургер (моб) + кнопки (десктоп) */}
          <div className="flex flex-1 items-center justify-end gap-2">
            <div className="flex items-center gap-1">
              <LanguageSwitcher />
              <ThemeToggle />
            </div>

            {/* Бургер только на мобилке */}
            <div className="lg:hidden">
              <Sheet>
                <SheetTrigger asChild>
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-10 w-10 rounded-xl"
                    aria-label={translations.header.mobileMenuLabel}
                  >
                    <Menu className="h-5 w-5" />
                  </Button>
                </SheetTrigger>
                {/* Мобильное меню: исправлено для доступности и адаптивности */}
                <SheetContent
                  side="top"
                  className="w-full max-w-full flex flex-col gap-4 pt-6 pb-6 px-6 bg-background/95 backdrop-blur-xl"
                  aria-describedby={undefined} // Отключает предупреждение об отсутствии Description
                >
                  <SheetHeader>
                    <SheetTitle className="flex items-center gap-2.5 text-left">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-linear-to-br from-primary to-violet-500 dark:to-[#ff79c6] text-primary-foreground">
                        <Code className="h-4 w-4" />
                      </span>
                      {translations.header.logo}
                    </SheetTitle>
                  </SheetHeader>
                  <nav className="flex flex-col gap-1 text-base">
                    {navItems.map((item) => (
                      <SheetClose asChild key={item.id}>
                        <a
                          href={`#${item.id}`}
                          className={cn(
                            'flex min-h-11 items-center justify-between rounded-xl px-4 py-2.5 font-medium transition-colors',
                            activeSection === item.id
                              ? 'bg-primary/10 text-primary'
                              : 'hover:bg-muted',
                          )}
                        >
                          {item.label}
                          <ArrowUpRight className="h-4 w-4 opacity-50" />
                        </a>
                      </SheetClose>
                    ))}
                  </nav>
                  <div className="mt-2 flex items-center gap-2 border-t pt-4">
                    <a
                      href="https://github.com/gtompel"
                      target="_blank"
                      rel="noreferrer"
                      className="flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl border bg-background px-3 text-sm font-medium hover:bg-muted"
                    >
                      <Github className="h-4 w-4" />
                      GitHub
                    </a>
                    <a
                      href="https://t.me/gtompel"
                      target="_blank"
                      rel="noreferrer"
                      className="flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl border bg-background px-3 text-sm font-medium hover:bg-muted"
                    >
                      <Send className="h-4 w-4" />
                      Telegram
                    </a>
                  </div>
                </SheetContent>
              </Sheet>
            </div>

            {/* Правые кнопки только на десктопе */}
            <div className="hidden lg:flex items-center gap-1">
              {(process.env.NODE_ENV === 'development' ||
                process.env.NEXT_PUBLIC_LIVE_DEV === '1') && (
                <LiveDev inline buttonClassName="h-10 w-10 rounded-xl" />
              )}
              <Button asChild variant="ghost" size="icon" className="h-10 w-10 rounded-xl">
                <a href="https://github.com/gtompel" target="_blank" rel="noreferrer">
                  <Github className="h-4 w-4" />
                  <span className="sr-only">GitHub</span>
                </a>
              </Button>
              <Button asChild variant="ghost" size="icon" className="h-10 w-10 rounded-xl">
                <a href="https://t.me/gtompel" target="_blank" rel="noreferrer">
                  <Send className="h-4 w-4" />
                  <span className="sr-only">Telegram</span>
                </a>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* ОСНОВНОЙ КОНТЕНТ */}
      <main className="flex-1 pt-16" id="main">
        {/* Герой-секция */}
        <section className="relative overflow-hidden pt-12 pb-16 md:pt-20 md:pb-24">
          {/* Фон: сетка и цветные пятна */}
          <div aria-hidden className="pointer-events-none absolute inset-0 z-0">
            <div
              className="absolute inset-0 bg-grid-pattern opacity-70"
              style={{
                maskImage: 'radial-gradient(ellipse 80% 60% at 50% 0%, black, transparent 75%)',
                WebkitMaskImage:
                  'radial-gradient(ellipse 80% 60% at 50% 0%, black, transparent 75%)',
              }}
            />
            <div className="absolute -top-24 left-1/2 h-105 w-180 -translate-x-1/2 rounded-full bg-primary/20 blur-[110px] dark:bg-primary/25" />
            <div className="absolute -right-20 top-1/3 h-80 w-80 rounded-full bg-violet-500/20 blur-[100px] dark:bg-[#ff79c6]/15" />
            <div className="absolute -left-20 bottom-0 h-72 w-72 rounded-full bg-sky-400/20 blur-[100px] dark:bg-[#8be9fd]/15" />
          </div>

          <div className="container relative z-10 grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="flex min-w-0 flex-col items-center space-y-6 text-center lg:items-start lg:text-left">
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3.5 py-1.5 text-xs font-medium text-primary backdrop-blur animate-fade-in">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 dark:bg-[#50fa7b]" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500 dark:bg-[#50fa7b]" />
                </span>
                {translations.hero.badge}
              </span>
              <h1 className="text-hero bg-linear-to-br from-foreground via-foreground to-primary bg-clip-text text-transparent animate-fade-in animation-delay-200">
                {translations.hero.title}
              </h1>
              <p className="font-mono text-sm uppercase tracking-[0.22em] text-primary animate-fade-in animation-delay-400">
                {translations.hero.subtitle}
              </p>
              <p className="max-w-140 text-base text-muted-foreground md:text-lg animate-fade-in animation-delay-600">
                {translations.hero.description}
              </p>
              <div className="flex w-full flex-col gap-3 pt-2 sm:w-auto sm:flex-row animate-fade-in animation-delay-600">
                <Button
                  asChild
                  size="lg"
                  className="h-12 rounded-full bg-linear-to-r from-primary to-violet-500 dark:to-[#ff79c6] px-7 text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:brightness-110 hover:shadow-xl hover:shadow-primary/30"
                >
                  <a href="#contact">
                    {translations.hero.primaryCta}
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="h-12 rounded-full border-2 bg-background/60 px-7 backdrop-blur transition-colors hover:bg-muted"
                >
                  <a href="#projects">
                    {translations.hero.secondaryCta}
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </Button>
              </div>
              {/* Краткие факты */}
              <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-2 text-sm text-muted-foreground lg:justify-start">
                <span className="inline-flex items-center gap-2">
                  <Briefcase className="h-4 w-4 text-primary" />
                  {targetYears}+ {summaryCards.find((card) => card.key === 'years')?.label}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Layers className="h-4 w-4 text-primary" />
                  {targetProjects} {summaryCards.find((card) => card.key === 'projects')?.label}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Languages className="h-4 w-4 text-primary" />
                  {summaryCards.find((card) => card.key === 'english')?.label}:{' '}
                  {summaryCards.find((card) => card.key === 'english')?.value}
                </span>
              </div>
            </div>

            {/* Декоративное окно с кодом */}
            <div className="relative mx-auto w-full min-w-0 max-w-125 lg:mx-0 animate-fade-in animation-delay-400">
              <div className="overflow-hidden rounded-2xl border border-border/70 bg-card/80 shadow-2xl shadow-primary/10 backdrop-blur">
                <div className="flex items-center gap-2 border-b border-border/60 bg-muted/50 px-4 py-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  <span className="ml-2 flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                    <Terminal className="h-3.5 w-3.5" />
                    developer.ts
                  </span>
                </div>
                {/* Стек выводится по строке — без горизонтальной прокрутки на мобильных */}
                <pre className="overflow-hidden p-5 font-mono text-[12.5px] leading-relaxed sm:text-[13.5px]">
                  <code>
                    <span className="text-violet-500 dark:text-[#bd93f9]">const</span>{' '}
                    <span className="text-sky-600 dark:text-[#8be9fd]">developer</span>{' '}
                    <span className="text-muted-foreground">=</span> {'{'}
                    {'\n  '}
                    <span className="text-sky-600 dark:text-[#8be9fd]">name</span>
                    <span className="text-muted-foreground">:</span>{' '}
                    <span className="text-emerald-600 dark:text-[#50fa7b]">
                      &apos;{translations.hero.title}&apos;
                    </span>
                    <span className="text-muted-foreground">,</span>
                    {'\n  '}
                    <span className="text-sky-600 dark:text-[#8be9fd]">role</span>
                    <span className="text-muted-foreground">:</span>{' '}
                    <span className="text-emerald-600 dark:text-[#50fa7b]">
                      &apos;{translations.hero.subtitle}&apos;
                    </span>
                    <span className="text-muted-foreground">,</span>
                    {'\n  '}
                    <span className="text-sky-600 dark:text-[#8be9fd]">stack</span>
                    <span className="text-muted-foreground">: [</span>
                    {'\n'}
                    {topTechnologies.map((tech, index) => (
                      <React.Fragment key={tech}>
                        <span className="text-muted-foreground">    </span>
                        <span className="text-emerald-600 dark:text-[#50fa7b]">
                          &apos;{tech}&apos;
                        </span>
                        {index < topTechnologies.length - 1 ? (
                          <span className="text-muted-foreground">,</span>
                        ) : null}
                        {'\n'}
                      </React.Fragment>
                    ))}
                    <span className="text-muted-foreground">  ],</span>
                    {'\n  '}
                    <span className="text-sky-600 dark:text-[#8be9fd]">focus</span>
                    <span className="text-muted-foreground">:</span>{' '}
                    <span className="text-emerald-600 dark:text-[#50fa7b]">
                      &apos;{translations.hero.focus}&apos;
                    </span>
                    <span className="text-muted-foreground">,</span>
                    {'\n'}
                    <span className="text-muted-foreground">{'}'}</span>
                  </code>
                </pre>
                <div className="flex items-center gap-2 border-t border-border/60 bg-muted/30 px-4 py-2.5 font-mono text-xs text-muted-foreground">
                  <span className="text-amber-600 dark:text-[#ffb86c]">{'//'}</span>
                  {translations.hero.focus}
                </div>
              </div>
            </div>
          </div>

          {/* Подсказка скролла */}
          <a
            href={`#${sectionOrder.find((id) => !hiddenSections.has(id)) ?? 'about'}`}
            className="relative z-10 mx-auto mt-12 hidden w-fit flex-col items-center gap-2 text-xs text-muted-foreground transition-colors hover:text-primary md:flex"
          >
            {translations.hero.scrollHint}
            <ArrowDown className="h-4 w-4 animate-bounce" />
          </a>
        </section>

        {/* Ключевые показатели */}
        <section className="container py-10 md:py-16" ref={statsRef}>
          <div className="rounded-3xl border bg-card/60 p-5 shadow-sm backdrop-blur sm:p-8">
            <h2 className="mb-6 bg-linear-to-r from-foreground to-foreground/70 bg-clip-text text-center text-2xl font-bold text-transparent md:text-3xl">
              {translations.summary.title}
            </h2>
            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-5">
              {summaryCards.map((card) => {
                const Icon = SUMMARY_ICON_MAP[card.key] ?? Sparkles;
                return (
                  <div
                    key={card.key}
                    className="group relative overflow-hidden rounded-2xl border bg-background/60 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg sm:p-5 max-lg:last:col-span-2"
                  >
                    <div className="pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full bg-primary/10 blur-2xl transition-opacity group-hover:opacity-100" />
                    <div className="relative flex items-center gap-3 sm:flex-col sm:items-start">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-transform group-hover:scale-105">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div>
                        <div className="text-2xl font-bold tracking-tight transition-colors group-hover:text-primary sm:text-3xl">
                          {renderSummaryValue(card.key)}
                        </div>
                        <div className="text-xs text-muted-foreground sm:text-sm">
                          {card.label}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-2 border-t pt-6">
              <span className="mr-1 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                {translations.summary.technologiesIntro}
              </span>
              {topTechnologies.map((tech, index) => (
                <Badge
                  key={index}
                  variant="secondary"
                  className="rounded-full border border-border/60 bg-muted/60 px-3 py-1 text-xs font-medium"
                >
                  {tech}
                </Badge>
              ))}
            </div>
          </div>
        </section>

        {/* Секции в порядке и видимости, заданными dev-редактором */}
        {sectionOrder.map((id) =>
          hiddenSections.has(id) ? null : (
            <React.Fragment key={id}>{sectionNodes[id]}</React.Fragment>
          ),
        )}
      </main>

      {/* ФУТЕР */}
      <footer className="border-t bg-muted/30">
        <div className="container flex flex-col items-center justify-between gap-6 py-8 md:flex-row">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-linear-to-br from-primary to-violet-500 dark:to-[#ff79c6] text-primary-foreground shadow-lg shadow-primary/20">
              <Code className="h-4 w-4" />
            </span>
            <div>
              <p className="text-sm font-semibold">{translations.header.logo}</p>
              <p className="text-xs text-muted-foreground">{translations.footer.rights}</p>
            </div>
          </div>
          <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="transition-colors hover:text-primary"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-1">
            <Button asChild variant="ghost" size="icon" className="h-11 w-11 rounded-full">
              <a href="https://github.com/gtompel" target="_blank" rel="noopener noreferrer">
                <Github />
                <span className="sr-only">{translations.footer.githubLabel}</span>
              </a>
            </Button>
            <Button asChild variant="ghost" size="icon" className="h-11 w-11 rounded-full">
              <a href="https://t.me/gtompel" target="_blank" rel="noopener noreferrer">
                <Send />
                <span className="sr-only">Telegram</span>
              </a>
            </Button>
            <Button asChild variant="ghost" size="icon" className="h-11 w-11 rounded-full">
              <a href="mailto:quimpik@yandex.ru">
                <Mail />
                <span className="sr-only">{translations.footer.emailLabel}</span>
              </a>
            </Button>
          </div>
        </div>
      </footer>

      {/* БЫСТРЫЕ ДЕЙСТВИЯ (всплывающая панель) */}
      <QuickActionsBar
        onCVEdit={() => setIsCVEditorOpen(true)}
        onPortfolioEdit={() => setIsPortfolioEditorOpen(true)}
      />

      {/* МОДАЛЬНЫЕ ОКНА */}
      <CVEditorModal isOpen={isCVEditorOpen} onClose={() => setIsCVEditorOpen(false)} />
      <PortfolioEditorModal
        isOpen={isPortfolioEditorOpen}
        onClose={() => setIsPortfolioEditorOpen(false)}
        initialValue={editorInitialValue}
        onSave={setPortfolioOverrides}
      />
      <CaseStudyModal
        isOpen={isCaseStudyOpen}
        onClose={() => setIsCaseStudyOpen(false)}
        projectName={currentCaseStudy?.title || ''}
        caseStudyData={currentCaseStudy ?? undefined}
      />
    </div>
  );
}
