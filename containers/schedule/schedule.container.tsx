import { useRouter } from 'expo-router';
import { Text, View } from 'react-native';

import { Button, Screen, TextHeading, TextMuted } from '@/components/primitives';
import { useCreateSchedule, useGetSchedules } from '@/services';
import { useAppTheme } from '@/theme';

export function ScheduleContainer() {
  const router = useRouter();
  const theme = useAppTheme();
  const { data: slots, loading, error, refetch } = useGetSchedules();
  const { createSchedule, loading: creatingSchedule } = useCreateSchedule();

  async function handleCreateDummySchedule() {
    const created = await createSchedule({
      time: '17:00',
      title: 'Closing Brief',
      owner: 'Admin Shift Sore',
    });

    if (created) {
      await refetch();
    }
  }

  return (
    <Screen title="Schedule" subtitle="Dummy schedule dibuat seperti time sheet sederhana.">
      <View style={{ gap: 10 }}>
        <Button
          label={creatingSchedule ? 'Menambahkan...' : 'Tambah Dummy Schedule'}
          variant="secondary"
          onPress={() => void handleCreateDummySchedule()}
        />
        {loading ? <TextMuted>Memuat schedule...</TextMuted> : null}
        {error ? <TextMuted>{error}</TextMuted> : null}
      </View>

      <View
        style={{
          gap: 12,
          borderWidth: 1,
          borderColor: theme.colors.border,
          borderRadius: 20,
          padding: 16,
          backgroundColor: theme.colors.mutedSurface,
        }}>
        {slots.map((slot, index) => (
          <View
            key={slot.time}
            style={{
              flexDirection: 'row',
              gap: 12,
              paddingBottom: 12,
              borderBottomWidth: index === slots.length - 1 ? 0 : 1,
              borderBottomColor: theme.colors.border,
            }}>
            <View style={{ width: 58 }}>
              <Text style={{ color: theme.colors.primary, fontWeight: '700', fontSize: 15 }}>{slot.time}</Text>
            </View>
            <View style={{ flex: 1, gap: 2 }}>
              <Text style={{ color: theme.colors.text, fontWeight: '600', fontSize: 15 }}>{slot.title}</Text>
              <Text style={{ color: theme.colors.textMuted, fontSize: 13 }}>{slot.owner}</Text>
            </View>
            <Button label="Detail" variant="ghost" onPress={() => router.push('/schedule-detail')} />
          </View>
        ))}
      </View>
    </Screen>
  );
}
