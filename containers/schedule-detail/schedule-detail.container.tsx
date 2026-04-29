import { useRouter } from 'expo-router';
import { Text, View } from 'react-native';

import { Button, Screen, TextMuted } from '@/components/primitives';
import { useAppTheme } from '@/theme';

export function ScheduleDetailContainer() {
  const router = useRouter();
  const theme = useAppTheme();

  return (
    <Screen title="Schedule Detail" subtitle="Contoh page detail tanpa menu tab.">
      <View
        style={{
          gap: 10,
          borderWidth: 1,
          borderColor: theme.colors.border,
          borderRadius: 20,
          padding: 16,
          backgroundColor: theme.colors.surface,
        }}>
        <Text style={{ color: theme.colors.text, fontSize: 16, fontWeight: '700' }}>Morning Brief</Text>
        <TextMuted>07:30 - 08:00</TextMuted>
        <Text style={{ color: theme.colors.text, fontSize: 14, lineHeight: 22 }}>
          Halaman ini menunjukkan struktur route yang tidak punya menu bawah. Cocok untuk detail, form edit, atau flow
          sekali jalan.
        </Text>
      </View>

      <Button label="Kembali" variant="secondary" onPress={() => router.back()} />
    </Screen>
  );
}
