'use client';

import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  DEFAULT_DEMO_MODULES,
  DEMO_MODULES_COOKIE,
  DEMO_MODULES_STORAGE_KEY,
  parseDemoModules,
  serializeDemoModules,
  type DemoModuleId,
} from '@/lib/demo-modules';

type DemoModulesContextValue = {
  modules: Record<DemoModuleId, boolean>;
  setModuleEnabled: (id: DemoModuleId, enabled: boolean) => void;
  isDevMode: boolean;
};

const DemoModulesContext = createContext<DemoModulesContextValue | null>(null);

function persist(modules: Record<DemoModuleId, boolean>) {
  const serialized = serializeDemoModules(modules);
  window.localStorage.setItem(DEMO_MODULES_STORAGE_KEY, serialized);
  document.cookie = `${DEMO_MODULES_COOKIE}=${encodeURIComponent(serialized)}; path=/; max-age=31536000; samesite=lax`;
}

export function DemoModulesProvider({ children }: { children: React.ReactNode }) {
  const isDevMode = process.env.NODE_ENV === 'development';
  const [modules, setModules] = useState(DEFAULT_DEMO_MODULES);

  useEffect(() => {
    if (!isDevMode) return;
    const stored = window.localStorage.getItem(DEMO_MODULES_STORAGE_KEY);
    const next = parseDemoModules(stored);
    persist(next);
    const frame = window.requestAnimationFrame(() => setModules(next));
    return () => window.cancelAnimationFrame(frame);
  }, [isDevMode]);

  const value = useMemo<DemoModulesContextValue>(
    () => ({
      modules: isDevMode ? modules : DEFAULT_DEMO_MODULES,
      isDevMode,
      setModuleEnabled: (id, enabled) => {
        setModules((current) => {
          const next = { ...current, [id]: enabled };
          persist(next);
          return next;
        });
      },
    }),
    [isDevMode, modules],
  );

  return <DemoModulesContext.Provider value={value}>{children}</DemoModulesContext.Provider>;
}

export function useDemoModules() {
  const context = useContext(DemoModulesContext);
  if (!context) {
    return {
      modules: DEFAULT_DEMO_MODULES,
      isDevMode: process.env.NODE_ENV === 'development',
      setModuleEnabled: () => {},
    };
  }
  return context;
}
