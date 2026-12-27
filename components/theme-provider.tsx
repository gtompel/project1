'use client';

import * as React from 'react';
import { ThemeProvider as NextThemesProvider, type ThemeProviderProps } from 'next-themes';

const clientScriptProps =
  typeof window === 'undefined' ? undefined : ({ type: 'application/json' } as const);

export function ThemeProvider({ children, scriptProps, ...props }: ThemeProviderProps) {
  return (
    <NextThemesProvider
      {...props}
      scriptProps={{
        ...scriptProps,
        ...clientScriptProps,
      }}
    >
      {children}
    </NextThemesProvider>
  );
}
