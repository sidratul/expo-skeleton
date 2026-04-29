import { defaultTheme } from './default-theme';
import type { AppTheme, ThemeConfigPayload, ThemeOverrides } from './theme.types';

export function mergeTheme(overrides?: ThemeOverrides | null): AppTheme {
  if (!overrides) {
    return defaultTheme;
  }

  return {
    ...defaultTheme,
    colors: {
      ...defaultTheme.colors,
      ...overrides.colors,
    },
  };
}

export function mapThemeConfigPayload(payload?: ThemeConfigPayload | null): ThemeOverrides {
  if (!payload) {
    return {};
  }

  return {
    colors: {
      ...(payload.primaryColor ? { primary: payload.primaryColor } : {}),
      ...(payload.backgroundColor ? { background: payload.backgroundColor } : {}),
      ...(payload.surfaceColor ? { surface: payload.surfaceColor } : {}),
      ...(payload.textColor ? { text: payload.textColor } : {}),
      ...(payload.textMutedColor ? { textMuted: payload.textMutedColor } : {}),
      ...(payload.dangerColor ? { danger: payload.dangerColor } : {}),
    },
  };
}
