import { useRouter } from 'expo-router';
import { Text, View } from 'react-native';

import { Button, Screen, TextMuted } from '@/components/primitives';
import { useGetReports } from '@/services';
import { useAppTheme } from '@/theme';

export function ReportsContainer() {
  const router = useRouter();
  const theme = useAppTheme();
  const { data: metrics, loading, error, refetch } = useGetReports();

  return (
    <Screen title="Laporan" subtitle="Dummy rekap cepat untuk dashboard operasional.">
      <View style={{ gap: 12 }}>
        {loading ? <TextMuted>Memuat laporan...</TextMuted> : null}
        {error ? <TextMuted>{error}</TextMuted> : null}
        {metrics.map((metric) => (
          <View
            key={metric.id}
            style={{
              gap: 4,
              borderWidth: 1,
              borderColor: theme.colors.border,
              borderRadius: 20,
              padding: 16,
              backgroundColor: theme.colors.surface,
            }}>
            <Text style={{ color: theme.colors.textMuted, fontSize: 13 }}>{metric.label}</Text>
            <Text style={{ color: theme.colors.text, fontWeight: '700', fontSize: 24 }}>{metric.value}</Text>
          </View>
        ))}

        <View
          style={{
            gap: 6,
            borderRadius: 20,
            padding: 16,
            backgroundColor: theme.colors.mutedSurface,
          }}>
          <Text style={{ color: theme.colors.text, fontWeight: '600', fontSize: 15 }}>Catatan</Text>
          <TextMuted>Halaman ini sengaja dummy. Nanti bisa diganti ke data GraphQL tanpa mengubah route pattern.</TextMuted>
        </View>

        <Button label="Refresh Laporan" variant="secondary" onPress={() => void refetch()} />
      </View>

      <Button label="Kembali ke Dashboard" variant="secondary" onPress={() => router.back()} />
    </Screen>
  );
}
