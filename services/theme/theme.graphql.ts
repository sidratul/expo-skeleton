import type { ThemeConfigPayload } from '@/theme';

export async function getThemeConfigWithGraphql(): Promise<ThemeConfigPayload | null> {
  await new Promise((resolve) => setTimeout(resolve, 200));

  return {
    primaryColor: '#2563EB',
    backgroundColor: '#FFFFFF',
    surfaceColor: '#FFFFFF',
    textColor: '#1F2937',
    textMutedColor: '#6B7280',
  };
}
