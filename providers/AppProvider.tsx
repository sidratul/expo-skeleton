import { useEffect, useState, type ReactNode } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ApolloProvider } from '@apollo/client/react';

import { apolloClient } from '@/services/graphql/apollo-client';
import { AppThemeProvider, mapThemeConfigPayload, type ThemeConfigPayload, type ThemeOverrides } from '@/theme';
import { AuthProvider } from './auth';
import { OverlayProvider } from './overlay';
import { RuntimeSync } from './runtime-sync';

type AppProviderProps = {
  children: ReactNode;
  loadThemeConfig?: () => Promise<ThemeConfigPayload | null>;
};

export function AppProvider({ children, loadThemeConfig }: AppProviderProps) {
  const [themeOverrides, setThemeOverrides] = useState<ThemeOverrides | null>(null);

  useEffect(() => {
    let active = true;

    async function syncTheme() {
      if (!loadThemeConfig) {
        return;
      }

      const payload = await loadThemeConfig();
      if (!active) {
        return;
      }

      setThemeOverrides(mapThemeConfigPayload(payload));
    }

    void syncTheme();

    return () => {
      active = false;
    };
  }, [loadThemeConfig]);

  return (
    <SafeAreaProvider>
      <ApolloProvider client={apolloClient}>
        <AuthProvider>
          <AppThemeProvider initialOverrides={themeOverrides}>
            <OverlayProvider>
              <RuntimeSync />
              {children}
            </OverlayProvider>
          </AppThemeProvider>
        </AuthProvider>
      </ApolloProvider>
    </SafeAreaProvider>
  );
}
