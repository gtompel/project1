import { z } from 'zod';
import type { CVData } from '@/lib/cv-data';
import type { PortfolioOverrides } from '@/lib/portfolio-content';


export const cvSchema = z.object({
  personal: z.object({
    name: z.string(),
    title: z.string(),
    email: z.string(),
    github: z.string(),
    telegram: z.string(),
  }),
  skills: z.object({
    frontend: z.string(),
    backend: z.string(),
    devops: z.string(),
    additional: z.string(),
  }),
  experience: z.array(
    z.object({
      company: z.string(),
      period: z.string(),
      position: z.string(),
      description: z.string(),
    }),
  ),
  projects: z.array(z.string()),
});

// --- Portfolio ------------------------------------------------------------

const sectionIdSchema = z.enum([
  'about',
  'skills',
  'experience',
  'projects',
  'testimonials',
  'contact',
]);

const skillsCategorySchema = z.object({
  title: z.string(),
  icon: z.string().optional(),
  items: z.array(z.string()),
  hidden: z.boolean().optional(),
});

const summaryCardSchema = z.object({
  key: z.string(),
  label: z.string(),
  suffix: z.string().optional(),
  value: z.string().optional(),
  hidden: z.boolean().optional(),
});

const navItemSchema = z.object({
  id: z.string(),
  label: z.string(),
  hidden: z.boolean().optional(),
});

const heroSchema = z.object({
  title: z.string().optional(),
  subtitle: z.string().optional(),
  description: z.string().optional(),
  primaryCta: z.string().optional(),
  secondaryCta: z.string().optional(),
  badge: z.string().optional(),
  focus: z.string().optional(),
  scrollHint: z.string().optional(),
});

const aboutCardSchema = z.object({
  title: z.string(),
  description: z.string(),
  icon: z.string().optional(),
  hidden: z.boolean().optional(),
});

const experienceItemSchema = z.object({
  year: z.string(),
  title: z.string(),
  company: z.string().optional(),
  description: z.string(),
  achievements: z.array(z.string()),
  quantifiedAchievements: z.array(z.string()).optional(),
  technologies: z.array(z.string()).optional(),
  type: z.enum(['job', 'project', 'certification', 'promotion']),
  hidden: z.boolean().optional(),
});

const projectTechnologySchema = z.object({
  name: z.string(),
  level: z.enum(['beginner', 'intermediate', 'advanced', 'expert']),
  description: z.string().optional(),
  projects: z.number().optional(),
});

const projectSchema = z.object({
  key: z.string().optional(),
  title: z.string(),
  description: z.string(),
  role: z.string().optional(),
  duration: z.string().optional(),
  teamSize: z.string().optional(),
  impact: z.string().optional(),
  metrics: z.array(z.string()).optional(),
  technologies: z.array(projectTechnologySchema).optional(),
  imageUrl: z.string().optional(),
  href: z.string().optional(),
  demoUrl: z.string().optional(),
  sourceUrl: z.string().optional(),
  caseStudyKey: z.string().optional(),
  projectKey: z.string().optional(),
  hidden: z.boolean().optional(),
});

const testimonialSchema = z.object({
  id: z.string().optional(),
  name: z.string(),
  role: z.string(),
  company: z.string().optional(),
  content: z.string(),
  rating: z.number(),
  project: z.string().optional(),
  hidden: z.boolean().optional(),
});

const contactLinkSchema = z.object({
  id: z.string(),
  label: z.string(),
  value: z.string(),
  href: z.string(),
  icon: z.string().optional(),
  hidden: z.boolean().optional(),
});

const sectionTextSchema = z.object({
  title: z.string().optional(),
  description: z.string().optional(),
  hidden: z.boolean().optional(),
});

export const portfolioSchema = z.object({
  stats: z
    .object({
      years: z.number().optional(),
      projects: z.number().optional(),
      technologies: z.number().optional(),
    })
    .optional(),
  english: z.string().optional(),
  relocation: z.string().optional(),
  summaryLabels: z.record(z.string(), z.string()).optional(),
  topTechnologies: z.array(z.string()).optional(),
  skillsDescription: z.string().optional(),
  skillsCategories: z.array(skillsCategorySchema).optional(),
  header: z.object({ logo: z.string().optional() }).optional(),
  hero: heroSchema.optional(),
  nav: z.array(navItemSchema).optional(),
  sectionOrder: z.array(sectionIdSchema).optional(),
  hiddenSections: z.array(sectionIdSchema).optional(),
  summary: z
    .object({
      title: z.string().optional(),
      technologiesIntro: z.string().optional(),
      topTechnologies: z.array(z.string()).optional(),
      cards: z.array(summaryCardSchema).optional(),
    })
    .optional(),
  about: z.object({ title: z.string().optional(), cards: z.array(aboutCardSchema).optional() }).optional(),
  skills: sectionTextSchema.extend({ categories: z.array(skillsCategorySchema).optional() }).optional(),
  experience: sectionTextSchema.extend({ timeline: z.array(experienceItemSchema).optional() }).optional(),
  projects: sectionTextSchema.extend({ list: z.array(projectSchema).optional() }).optional(),
  testimonials: sectionTextSchema.extend({ items: z.array(testimonialSchema).optional() }).optional(),
  contact: sectionTextSchema.extend({ links: z.array(contactLinkSchema).optional() }).optional(),
  footer: z.object({ rights: z.string().optional() }).optional(),
});

// --- Компиляторные ассерты соответствия типам ------------------------------

type _CVMatches = z.infer<typeof cvSchema> extends CVData
  ? CVData extends z.infer<typeof cvSchema>
    ? true
    : never
  : never;
type _PortfolioMatches = z.infer<typeof portfolioSchema> extends PortfolioOverrides
  ? PortfolioOverrides extends z.infer<typeof portfolioSchema>
    ? true
    : never
  : never;

const _cvCheck: _CVMatches = true;
const _portfolioCheck: _PortfolioMatches = true;

// --- Документ контента ----------------------------------------------------

export type ContentKind = 'cv' | 'portfolio';

export type ContentMeta = {
  version: number;
  updatedAt: string;
  updatedBy?: string;
};

export type ContentDocument<T> = {
  meta: ContentMeta;
  data: T;
};

export type CVContentDocument = ContentDocument<CVData>;
export type PortfolioContentDocument = ContentDocument<PortfolioOverrides>;
