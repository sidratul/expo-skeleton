import { ReactNode } from 'react';
import { Text, View } from 'react-native';

import { useAppTheme } from '@/theme';

export function TextHeading({ children }: { children: ReactNode }) {
  const theme = useAppTheme();
  return (
    <View>
      <Text style={{ fontSize: 28, fontWeight: '700', color: theme.colors.text }}>{children}</Text>
    </View>
  );
}

export function TextLabel({ children, required }: { children: ReactNode; required?: boolean }) {
  const theme = useAppTheme();
  return (
    <View>
      <Text style={{ fontSize: 14, fontWeight: '600', color: theme.colors.text }}>
        {children}
        {required ? <Text style={{ fontSize: 14, fontWeight: '600', color: theme.colors.danger }}> *</Text> : null}
      </Text>
    </View>
  );
}

export function TextMuted({ children }: { children: ReactNode }) {
  const theme = useAppTheme();
  return (
    <View>
      <Text style={{ fontSize: 14, fontWeight: '400', color: theme.colors.textMuted }}>{children}</Text>
    </View>
  );
}

export function TextError({ children }: { children: ReactNode }) {
  const theme = useAppTheme();
  return (
    <View>
      <Text style={{ fontSize: 12, fontWeight: '500', color: theme.colors.danger }}>{children}</Text>
    </View>
  );
}
