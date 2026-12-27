import type { TranslationSchema } from '@/locales/ru';

export type SkillsCategory = {
  title: string;
  icon?: string;
  items: string[];
  hidden?: boolean;
};

export type SummaryCardOverride = {
  key: string;
  label: string;
  suffix?: string;
  value?: string;
  hidden?: boolean;
};

export type NavItemOverride = {
  id: string;
  label: string;
  hidden?: boolean;
};

export type HeroOverride = {
  title?: string;
  subtitle?: string;
  description?: string;
  primaryCta?: string;
  secondaryCta?: string;
  badge?: string;
  focus?: string;
  scrollHint?: string;
};

export type AboutCardOverride = {
  title: string;
  description: string;
  icon?: string;
  hidden?: boolean;
};

export type ExperienceItemOverride = {
  year: string;
  title: string;
  company?: string;
  description: string;
  achievements: string[];
  quantifiedAchievements?: string[];
  technologies?: string[];
  type: 'job' | 'project' | 'certification' | 'promotion';
  hidden?: boolean;
};

export type ProjectTechnologyOverride = {
  name: string;
  level: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  description?: string;
  projects?: number;
};

export type ProjectOverride = {
  key?: string;
  title: string;
  description: string;
  role?: string;
  duration?: string;
  teamSize?: string;
  impact?: string;
  metrics?: string[];
  technologies?: ProjectTechnologyOverride[];
  imageUrl?: string;
  href?: string;
  demoUrl?: string;
  sourceUrl?: string;
  caseStudyKey?: string;
  projectKey?: string;
  hidden?: boolean;
};

export type TestimonialOverride = {
  id?: string;
  name: string;
  role: string;
  company?: string;
  content: string;
  rating: number;
  project?: string;
  hidden?: boolean;
};

export type ContactLinkOverride = {
  id: string;
  label: string;
  value: string;
  href: string;
  icon?: string;
  hidden?: boolean;
};

export type SectionId =
  | 'about'
  | 'skills'
  | 'experience'
  | 'projects'
  | 'testimonials'
  | 'contact';

export const DEFAULT_SECTION_ORDER: SectionId[] = [
  'about',
  'skills',
  'experience',
  'projects',
  'testimonials',
  'contact',
];

export const SECTION_LABELS: Record<SectionId, string> = {
  about: 'Обо мне',
  skills: 'Навыки',
  experience: 'Опыт',
  projects: 'Проекты',
  testimonials: 'Отзывы',
  contact: 'Контакты',
};

export type SectionTextOverride = {
  title?: string;
  description?: string;
  hidden?: boolean;
};

export type PortfolioStatsOverride = {
  years?: number;
  projects?: number;
  technologies?: number;
};

export type PortfolioOverrides = {
  // Счётчики в блоке «Ключевые показатели»
  stats?: PortfolioStatsOverride;
  // Совместимость со старым форматом
  english?: string;
  relocation?: string;
  summaryLabels?: Record<string, string>;
  topTechnologies?: string[];
  skillsDescription?: string;
  skillsCategories?: SkillsCategory[];

  // Полный снимок редактируемого портфолио
  header?: { logo?: string };
  hero?: HeroOverride;
  nav?: NavItemOverride[];
  sectionOrder?: SectionId[];
  hiddenSections?: SectionId[];
  summary?: {
    title?: string;
    technologiesIntro?: string;
    topTechnologies?: string[];
    cards?: SummaryCardOverride[];
  };
  about?: { title?: string; cards?: AboutCardOverride[] };
  skills?: SectionTextOverride & { categories?: SkillsCategory[] };
  experience?: SectionTextOverride & { timeline?: ExperienceItemOverride[] };
  projects?: SectionTextOverride & { list?: ProjectOverride[] };
  testimonials?: SectionTextOverride & { items?: TestimonialOverride[] };
  contact?: SectionTextOverride & { links?: ContactLinkOverride[] };
  footer?: { rights?: string };
};

export const PORTFOLIO_CONTENT_STORAGE_KEY = 'portfolio-dev-content';

export function readPortfolioOverrides(): PortfolioOverrides | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(PORTFOLIO_CONTENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Record<string, unknown> | null;
    if (!parsed || typeof parsed !== 'object') return null;

    // Нормализуем legacy-формат: years/projects/technologies → stats
    const legacy = parsed as Record<string, unknown>;
    const stats: PortfolioStatsOverride = { ...(legacy.stats as PortfolioStatsOverride) };
    if (typeof legacy.years === 'number') stats.years = legacy.years;
    if (typeof legacy.projects === 'number') stats.projects = legacy.projects;
    if (typeof legacy.technologies === 'number') stats.technologies = legacy.technologies;
    delete legacy.years;
    delete legacy.projects;
    delete legacy.technologies;

    return { ...(legacy as PortfolioOverrides), stats };
  } catch {
    return null;
  }
}

export function writePortfolioOverrides(overrides: PortfolioOverrides) {
  window.localStorage.setItem(PORTFOLIO_CONTENT_STORAGE_KEY, JSON.stringify(overrides));
}

export function clearPortfolioOverrides() {
  window.localStorage.removeItem(PORTFOLIO_CONTENT_STORAGE_KEY);
}

type TranslationCard = TranslationSchema['summary']['cards'][number];

/**
 * Применяет пользовательские правки к переводам портфолио.
 * Возвращает новый объект, не мутируя исходные переводы.
 */
export function applyPortfolioOverrides(
  translations: TranslationSchema,
  overrides: PortfolioOverrides,
): TranslationSchema {
  const result = structuredClone(translations) as TranslationSchema;

  // Шапка
  if (overrides.header?.logo !== undefined) {
    result.header.logo = overrides.header.logo;
  }

  // Hero
  if (overrides.hero) {
    const hero = result.hero as Record<string, string>;
    for (const [key, value] of Object.entries(overrides.hero)) {
      if (typeof value === 'string') hero[key] = value;
    }
  }

  // Порядок и скрытие секций
  const sectionOrder = (overrides.sectionOrder ?? DEFAULT_SECTION_ORDER).filter((id) =>
    DEFAULT_SECTION_ORDER.includes(id),
  );
  const hiddenSections = new Set<SectionId>(overrides.hiddenSections ?? []);

  // Навигация
  const navSource: NavItemOverride[] = overrides.nav
    ? overrides.nav
    : result.nav.items.map((item) => ({ id: item.id, label: item.label }));
  const navItems = navSource
    .filter((item) => !item.hidden && !hiddenSections.has(item.id as SectionId))
    .map((item) => ({ id: item.id, label: item.label }));
  const orderIndex = (id: string) => {
    const index = sectionOrder.indexOf(id as SectionId);
    return index === -1 ? sectionOrder.length : index;
  };
  navItems.sort((a, b) => orderIndex(a.id) - orderIndex(b.id));
  result.nav.items = navItems as TranslationSchema['nav']['items'];

  // Ключевые показатели
  if (overrides.summary?.title !== undefined) {
    result.summary.title = overrides.summary.title;
  }
  if (overrides.summary?.technologiesIntro !== undefined) {
    result.summary.technologiesIntro = overrides.summary.technologiesIntro;
  }
  const topTechnologies =
    overrides.summary?.topTechnologies ?? overrides.topTechnologies ?? result.summary.topTechnologies;
  result.summary.topTechnologies = [...topTechnologies];

  const cardSource: SummaryCardOverride[] = overrides.summary?.cards
    ? overrides.summary.cards
    : result.summary.cards.map((card) => ({
        key: card.key,
        label: card.label,
        suffix: 'suffix' in card ? card.suffix : undefined,
        value: 'value' in card ? card.value : undefined,
      }));

  const mappedCards: SummaryCardOverride[] = [];
  for (const card of cardSource) {
    if (card.hidden) continue;
    const next: SummaryCardOverride = {
      key: card.key,
      label: overrides.summaryLabels?.[card.key] ?? card.label,
    };
    const suffix = card.suffix;
    if (suffix) next.suffix = suffix;

    if (card.key === 'english' && overrides.english !== undefined) {
      next.value = overrides.english;
    } else if (card.key === 'relocation' && overrides.relocation !== undefined) {
      next.value = overrides.relocation;
    } else if (card.value !== undefined) {
      next.value = card.value;
    }
    mappedCards.push(next);
  }
  result.summary.cards = mappedCards as TranslationCard[];

  // Обо мне
  if (overrides.about?.title !== undefined) {
    result.about.sectionTitle = overrides.about.title;
  }
  if (overrides.about?.cards) {
    const cards = overrides.about.cards
      .filter((card) => !card.hidden)
      .map((card) => ({
        title: card.title,
        description: card.description,
        icon: card.icon ?? 'code',
      }));
    result.about.cards = cards as TranslationSchema['about']['cards'];
  }

  // Навыки
  const skillsTitle = overrides.skills?.title;
  if (skillsTitle !== undefined) {
    result.skills.sectionTitle = skillsTitle;
  }
  const skillsDescription = overrides.skills?.description ?? overrides.skillsDescription;
  if (skillsDescription !== undefined) {
    result.skills.description = skillsDescription;
  }
  const skillsCategories = overrides.skills?.categories ?? overrides.skillsCategories;
  if (skillsCategories) {
    const categories = skillsCategories
      .filter((category) => !category.hidden)
      .map((category) => ({
        title: category.title,
        ...(category.icon ? { icon: category.icon } : {}),
        items: [...category.items],
      }));
    result.skills.categories = categories as TranslationSchema['skills']['categories'];
  }

  // Опыт
  if (overrides.experience?.title !== undefined) {
    result.experience.sectionTitle = overrides.experience.title;
  }
  if (overrides.experience?.description !== undefined) {
    result.experience.description = overrides.experience.description;
  }
  if (overrides.experience?.timeline) {
    const timeline = overrides.experience.timeline
      .filter((item) => !item.hidden)
      .map((item) => ({
        year: item.year,
        title: item.title,
        ...(item.company ? { company: item.company } : {}),
        description: item.description,
        achievements: [...item.achievements],
        ...(item.quantifiedAchievements?.length
          ? { quantifiedAchievements: [...item.quantifiedAchievements] }
          : {}),
        ...(item.technologies?.length ? { technologies: [...item.technologies] } : {}),
        type: item.type,
      }));
    result.experience.timeline = timeline as TranslationSchema['experience']['timeline'];
  }

  // Проекты
  if (overrides.projects?.title !== undefined) {
    result.projects.sectionTitle = overrides.projects.title;
  }
  if (overrides.projects?.description !== undefined) {
    result.projects.description = overrides.projects.description;
  }
  if (overrides.projects?.list) {
    const list = overrides.projects.list
      .filter((project) => !project.hidden)
      .map((project) => ({
        key: project.key ?? project.title.toLowerCase().replace(/\s+/g, '-'),
        title: project.title,
        description: project.description,
        ...(project.role !== undefined ? { role: project.role } : {}),
        ...(project.duration !== undefined ? { duration: project.duration } : {}),
        ...(project.teamSize !== undefined ? { teamSize: project.teamSize } : {}),
        ...(project.impact !== undefined ? { impact: project.impact } : {}),
        ...(project.metrics?.length ? { metrics: [...project.metrics] } : {}),
        technologies: (project.technologies ?? []).map((tech) => ({
          name: tech.name,
          level: tech.level,
          ...(tech.description ? { description: tech.description } : {}),
          ...(tech.projects !== undefined ? { projects: tech.projects } : {}),
        })),
        ...(project.imageUrl !== undefined ? { imageUrl: project.imageUrl } : {}),
        ...(project.href !== undefined ? { href: project.href } : {}),
        ...(project.demoUrl !== undefined ? { demoUrl: project.demoUrl } : {}),
        ...(project.sourceUrl !== undefined ? { sourceUrl: project.sourceUrl } : {}),
        ...(project.caseStudyKey ? { caseStudyKey: project.caseStudyKey } : {}),
        ...(project.projectKey ? { projectKey: project.projectKey } : {}),
      }));
    result.projects.list = list as TranslationSchema['projects']['list'];
  }

  // Отзывы
  if (overrides.testimonials?.title !== undefined) {
    result.testimonials.sectionTitle = overrides.testimonials.title;
  }
  if (overrides.testimonials?.description !== undefined) {
    result.testimonials.description = overrides.testimonials.description;
  }
  if (overrides.testimonials?.items) {
    const items = overrides.testimonials.items
      .filter((item) => !item.hidden)
      .map((item, index) => ({
        id: item.id ?? `testimonial-${index + 1}`,
        name: item.name,
        role: item.role,
        ...(item.company ? { company: item.company } : {}),
        content: item.content,
        rating: item.rating,
        ...(item.project ? { project: item.project } : {}),
      }));
    result.testimonials.items = items as TranslationSchema['testimonials']['items'];
  }

  // Контакты
  if (overrides.contact?.title !== undefined) {
    result.contact.sectionTitle = overrides.contact.title;
  }
  if (overrides.contact?.description !== undefined) {
    result.contact.description = overrides.contact.description;
  }
  if (overrides.contact?.links) {
    const links = overrides.contact.links
      .filter((link) => !link.hidden)
      .map((link) => ({
        id: link.id,
        label: link.label,
        value: link.value,
        href: link.href,
        icon: link.icon ?? 'mail',
      }));
    result.contact.links = links as TranslationSchema['contact']['links'];
  }

  // Футер
  if (overrides.footer?.rights !== undefined) {
    result.footer.rights = overrides.footer.rights;
  }

  return result;
}

/**
 * Создаёт полный снимок текущего портфолио для редактора.
 */
export function createPortfolioSnapshot(
  translations: TranslationSchema,
  stats?: { years: number; projects: number; technologies: number },
  layout?: { sectionOrder?: SectionId[]; hiddenSections?: SectionId[] },
): PortfolioOverrides {
  return {
    stats: stats ? { ...stats } : undefined,
    header: { logo: translations.header.logo },
    hero: {
      title: translations.hero.title,
      subtitle: translations.hero.subtitle,
      description: translations.hero.description,
      primaryCta: translations.hero.primaryCta,
      secondaryCta: translations.hero.secondaryCta,
      badge: translations.hero.badge,
      focus: translations.hero.focus,
      scrollHint: translations.hero.scrollHint,
    },
    nav: translations.nav.items.map((item) => ({ id: item.id, label: item.label })),
    sectionOrder: layout?.sectionOrder ? [...layout.sectionOrder] : [...DEFAULT_SECTION_ORDER],
    hiddenSections: layout?.hiddenSections ? [...layout.hiddenSections] : [],
    summary: {
      title: translations.summary.title,
      technologiesIntro: translations.summary.technologiesIntro,
      topTechnologies: [...translations.summary.topTechnologies],
      cards: translations.summary.cards.map((card) => ({
        key: card.key,
        label: card.label,
        ...('suffix' in card && card.suffix ? { suffix: card.suffix } : {}),
        ...('value' in card && card.value !== undefined ? { value: card.value } : {}),
      })),
    },
    about: {
      title: translations.about.sectionTitle,
      cards: translations.about.cards.map((card) => ({
        title: card.title,
        description: card.description,
        icon: card.icon,
      })),
    },
    skills: {
      title: translations.skills.sectionTitle,
      description: translations.skills.description,
      categories: translations.skills.categories.map((category) => ({
        title: category.title,
        icon: category.icon,
        items: [...category.items],
      })),
    },
    experience: {
      title: translations.experience.sectionTitle,
      description: translations.experience.description,
      timeline: translations.experience.timeline.map((item) => ({
        year: item.year,
        title: item.title,
        ...(item.company ? { company: item.company } : {}),
        description: item.description,
        achievements: [...item.achievements],
        ...(item.quantifiedAchievements?.length
          ? { quantifiedAchievements: [...item.quantifiedAchievements] }
          : {}),
        ...(item.technologies?.length ? { technologies: [...item.technologies] } : {}),
        type: item.type as ExperienceItemOverride['type'],
      })),
    },
    projects: {
      title: translations.projects.sectionTitle,
      description: translations.projects.description,
      list: translations.projects.list.map((project) => ({
        key: project.key,
        title: project.title,
        description: project.description,
        role: project.role,
        duration: project.duration,
        teamSize: project.teamSize,
        impact: project.impact,
        metrics: [...project.metrics],
        technologies: project.technologies.map((tech) => ({
          name: tech.name,
          level: tech.level as ProjectTechnologyOverride['level'],
          description: tech.description,
          projects: tech.projects,
        })),
        imageUrl: project.imageUrl,
        href: project.href,
        demoUrl: project.demoUrl,
        sourceUrl: project.sourceUrl,
        caseStudyKey: 'caseStudyKey' in project ? project.caseStudyKey : undefined,
      })),
    },
    testimonials: {
      title: translations.testimonials.sectionTitle,
      description: translations.testimonials.description,
      items: translations.testimonials.items.map((item) => ({
        id: item.id,
        name: item.name,
        role: item.role,
        ...(item.company ? { company: item.company } : {}),
        content: item.content,
        rating: item.rating,
        ...(item.project ? { project: item.project } : {}),
      })),
    },
    contact: {
      title: translations.contact.sectionTitle,
      description: translations.contact.description,
      links: translations.contact.links.map((link) => ({
        id: link.id,
        label: link.label,
        value: link.value,
        href: link.href,
        icon: link.icon,
      })),
    },
    footer: { rights: translations.footer.rights },
  };
}
