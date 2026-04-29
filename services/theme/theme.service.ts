import { getApiTransport } from '@/services/config';
import type { ThemeConfigPayload } from '@/theme';

import { getThemeConfigWithGraphql } from './theme.graphql';
import { getThemeConfigWithRest } from './theme.rest';

async function getThemeConfig(): Promise<ThemeConfigPayload | null> {
  const transport = getApiTransport();

  if (transport === 'graphql') {
    return getThemeConfigWithGraphql();
  }

  return getThemeConfigWithRest();
}

export const themeService = {
  getThemeConfig,
};
