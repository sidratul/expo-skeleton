import { useRouter } from 'expo-router';
import { Text, View } from 'react-native';

import { Button, Screen, TextMuted } from '@/components/primitives';
import { useAuth } from '@/providers/auth';
import { useAppTheme } from '@/theme';

export function ProfileContainer() {
  const router = useRouter();
  const theme = useAppTheme();
  const { user, signOut } = useAuth();

  return (
    <Screen title="Profile" subtitle="Area akun untuk lihat profil, update profil, dan logout.">
      <View
        style={{
          gap: 12,
          borderWidth: 1,
          borderColor: theme.colors.border,
          borderRadius: 20,
          padding: 16,
          backgroundColor: theme.colors.surface,
        }}>
        <View style={{ gap: 4 }}>
          <Text style={{ color: theme.colors.textMuted, fontSize: 13 }}>Nama</Text>
          <Text style={{ color: theme.colors.text, fontSize: 18, fontWeight: '700' }}>{user?.name ?? '-'}</Text>
        </View>
        <View style={{ gap: 4 }}>
          <Text style={{ color: theme.colors.textMuted, fontSize: 13 }}>Email</Text>
          <Text style={{ color: theme.colors.text, fontSize: 15 }}>{user?.email ?? '-'}</Text>
        </View>
        <View style={{ gap: 4 }}>
          <Text style={{ color: theme.colors.textMuted, fontSize: 13 }}>Role</Text>
          <Text style={{ color: theme.colors.text, fontSize: 15 }}>{user?.role ?? '-'}</Text>
        </View>
      </View>

      <View style={{ gap: 10 }}>
        <Button label="Update Profile" onPress={() => router.push('/profile-update')} />
        <Button
          label="Logout"
          variant="ghost"
          onPress={() => {
            signOut();
            router.replace('/login');
          }}
        />
        <TextMuted>Page ini tetap di tab menu. Untuk edit detail, pindah ke route tanpa menu.</TextMuted>
      </View>
    </Screen>
  );
}
