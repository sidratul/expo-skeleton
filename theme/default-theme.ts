import type { AppTheme } from './theme.types';

export const defaultTheme: AppTheme = {
  colors: {
    background: '#FFFFFF',
    surface: '#FFFFFF',
    mutedSurface: '#F6F7FB',
    border: '#E5E7EF',
    text: '#1F2937',
    textMuted: '#6B7280',
    primary: '#2563EB',
    primaryText: '#FFFFFF',
    danger: '#DC2626',
    overlay: 'rgba(15, 23, 42, 0.36)',
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    xxl: 24,
  },
  radius: {
    sm: 8,
    md: 12,
    lg: 16,
  },
};
