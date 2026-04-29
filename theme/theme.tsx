import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

import { defaultTheme } from './default-theme';
import { mergeTheme } from './theme.utils';
import type { AppTheme, ThemeOverrides } from './theme.types';

type ThemeContextValue = {
  theme: AppTheme;
  setThemeOverrides: (overrides?: ThemeOverrides | null) => void;
  resetTheme: () => void;
};

const ThemeContext = createContext<ThemeContextValue>({
  theme: defaultTheme,
  setThemeOverrides: () => undefined,
  resetTheme: () => undefined,
});

export function AppThemeProvider({
  children,
  initialOverrides,
}: {
  children: ReactNode;
  initialOverrides?: ThemeOverrides | null;
}) {
  const [overrides, setOverrides] = useState<ThemeOverrides | null>(initialOverrides ?? null);

  useEffect(() => {
    setOverrides(initialOverrides ?? null);
  }, [initialOverrides]);

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme: mergeTheme(overrides),
      setThemeOverrides: (nextOverrides) => {
        setOverrides(nextOverrides ?? null);
      },
      resetTheme: () => {
        setOverrides(null);
      },
    }),
    [overrides],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useAppTheme() {
  return useContext(ThemeContext).theme;
}

export function useThemeController() {
  return useContext(ThemeContext);
}
