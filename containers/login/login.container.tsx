import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button, TextHeading, TextMuted } from '@/components/primitives';
import { useAuth } from '@/providers/auth';
import { authService } from '@/services';
import { useAppTheme } from '@/theme';

import type { LoginFormValues } from './login.schema';
import { LoginForm } from './login.form';

export function LoginContainer() {
  const router = useRouter();
  const theme = useAppTheme();
  const { signIn } = useAuth();
  const [loading, setLoading] = useState(false);

  async function handleSubmit(values: LoginFormValues) {
    try {
      setLoading(true);
      const result = await authService.login(values);
      signIn(result.user);
      router.replace('/dashboard');
    } finally {
      setLoading(false);
    }
  }

  return (
    <SafeAreaView edges={['top', 'right', 'bottom', 'left']} style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View style={{ flex: 1, paddingHorizontal: 20, paddingTop: 20, paddingBottom: 28, justifyContent: 'space-between' }}>
          <View style={{ gap: 18 }}>
            <View
              style={{
                gap: 14,
                borderRadius: 24,
                padding: 20,
                backgroundColor: theme.colors.mutedSurface,
              }}>
              <View
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 18,
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: theme.colors.primary,
                }}>
                <Text style={{ color: theme.colors.primaryText, fontSize: 22, fontWeight: '700' }}>M</Text>
              </View>
              <View style={{ gap: 8 }}>
                <TextHeading>Masuk</TextHeading>
                <TextMuted>Skeleton ini langsung pakai route ke dashboard dummy setelah login berhasil.</TextMuted>
              </View>
            </View>

            <LoginForm loading={loading} onSubmit={handleSubmit} />
          </View>

          <View style={{ gap: 8, paddingTop: 24 }}>
            <TextMuted>Dummy flow: gunakan email valid apa saja dan isi password.</TextMuted>
            <Button
              label="Lupa Password"
              variant="ghost"
              onPress={() => Alert.alert('TODO', 'Buat page baru dengan pattern yang sama jika memang dibutuhkan.')}
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
