export type AppTheme = {
  colors: {
    background: string;
    surface: string;
    mutedSurface: string;
    border: string;
    text: string;
    textMuted: string;
    primary: string;
    primaryText: string;
    danger: string;
    overlay: string;
  };
  spacing: {
    xs: number;
    sm: number;
    md: number;
    lg: number;
    xl: number;
    xxl: number;
  };
  radius: {
    sm: number;
    md: number;
    lg: number;
  };
};

export type ThemeColorOverrides = Partial<AppTheme['colors']>;

export type ThemeOverrides = {
  colors?: ThemeColorOverrides;
};

export type ThemeConfigPayload = {
  primaryColor?: string | null;
  backgroundColor?: string | null;
  surfaceColor?: string | null;
  textColor?: string | null;
  textMutedColor?: string | null;
  dangerColor?: string | null;
};
