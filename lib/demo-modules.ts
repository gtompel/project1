export const DEMO_MODULES = [
  {
    id: 'hr',
    title: 'HR Система',
    href: '/demo/hr',
    projectKey: 'hr-system',
    fallbackUrl: 'https://kebab-omega.vercel.app/',
  },
  {
    id: 'gto',
    title: 'Протоколы ГТО',
    href: '/demo/gto',
    projectKey: 'gto-system',
    fallbackUrl: 'https://duel2hero.vercel.app/',
  },
  {
    id: 'fitportal',
    title: 'FitPortal',
    href: '/demo/fitportal',
    projectKey: 'fitportal',
    fallbackUrl: '/demo/fitportal',
  },
] as const;

export type DemoModuleId = (typeof DEMO_MODULES)[number]['id'];

export const DEMO_MODULES_STORAGE_KEY = 'portfolio-demo-modules';
export const DEMO_MODULES_COOKIE = 'portfolio_demo_modules';

export const DEFAULT_DEMO_MODULES: Record<DemoModuleId, boolean> = {
  hr: true,
  gto: true,
  fitportal: true,
};

export function parseDemoModules(value?: string | null): Record<DemoModuleId, boolean> {
  if (!value) return { ...DEFAULT_DEMO_MODULES };

  try {
    const parsed = JSON.parse(value) as Partial<Record<DemoModuleId, boolean>>;
    return {
      hr: parsed.hr !== false,
      gto: parsed.gto !== false,
      fitportal: parsed.fitportal !== false,
    };
  } catch {
    return { ...DEFAULT_DEMO_MODULES };
  }
}

export function serializeDemoModules(modules: Record<DemoModuleId, boolean>) {
  return JSON.stringify(modules);
}

export function getDemoModuleByProjectKey(projectKey?: string) {
  return DEMO_MODULES.find((module) => module.projectKey === projectKey);
}
