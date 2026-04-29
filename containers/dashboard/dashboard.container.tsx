import { useRouter } from 'expo-router';
import { Text, View } from 'react-native';

import { Button, Screen, TextHeading, TextMuted } from '@/components/primitives';
import { useAlert, useDrawer, useModal } from '@/providers/overlay';
import { useAppTheme } from '@/theme';

const actions = [
  {
    title: 'Schedule',
    description: 'Lihat bentuk schedule seperti time sheet harian untuk tim atau aktivitas.',
    route: '/schedule' as const,
  },
  {
    title: 'Laporan',
    description: 'Buka ringkasan hasil operasional, absensi, dan rekap dummy.',
    route: '/reports' as const,
  },
];

export function DashboardContainer() {
  const router = useRouter();
  const theme = useAppTheme();
  const { showAlert } = useAlert();
  const { showModal } = useModal();
  const { showDrawer } = useDrawer();

  return (
    <Screen title="Dashboard" subtitle="Dua fungsi utama dummy untuk baseline skeleton ini.">
      <View style={{ gap: 12 }}>
        {actions.map((action) => (
          <View
            key={action.title}
            style={{
              gap: 10,
              borderWidth: 1,
              borderColor: theme.colors.border,
              borderRadius: 20,
              padding: 16,
              backgroundColor: theme.colors.surface,
            }}>
            <View style={{ gap: 6 }}>
              <TextHeading>{action.title}</TextHeading>
              <TextMuted>{action.description}</TextMuted>
            </View>
            <Button label={`Buka ${action.title}`} onPress={() => router.push(action.route)} />
          </View>
        ))}
        <View style={{ gap: 10 }}>
          <TextMuted>Contoh overlay global lewat hook:</TextMuted>
          <Button
            label="Buka Alert"
            variant="secondary"
            onPress={() =>
              showAlert({
                title: 'Alert Dummy',
                description: 'Alert ini dibuka dari hook global, bukan dari state lokal page.',
                cancelLabel: 'Tutup',
                confirmLabel: 'Lanjut',
              })
            }
          />
          <Button
            label="Buka Modal"
            variant="secondary"
            onPress={() =>
              showModal({
                title: 'Modal Dummy',
                description: 'Modal ini cocok untuk preview atau konfirmasi ringan.',
                content: (
                  <View style={{ gap: 8 }}>
                    <Text style={{ color: theme.colors.text, fontSize: 14, lineHeight: 22 }}>
                      Konten modal bisa berupa ReactNode apa pun dan tetap dikontrol dari hook yang sama.
                    </Text>
                  </View>
                ),
              })
            }
          />
          <Button
            label="Buka Drawer"
            variant="secondary"
            onPress={() =>
              showDrawer({
                title: 'Drawer Dummy',
                description: 'Drawer cocok untuk action sheet, filter, atau form singkat.',
                content: (
                  <View style={{ gap: 8 }}>
                    <Text style={{ color: theme.colors.text, fontSize: 14, lineHeight: 22 }}>
                      Ini contoh isi drawer. Nanti bisa diganti ke filter atau edit cepat.
                    </Text>
                  </View>
                ),
              })
            }
          />
        </View>
      </View>
    </Screen>
  );
}
