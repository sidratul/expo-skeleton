import { useRouter } from 'expo-router';
import { useState } from 'react';

import { Button, Screen, TextMuted } from '@/components/primitives';
import { useAuth } from '@/providers/auth';

import { ProfileUpdateForm } from './profile-update.form';
import type { ProfileUpdateFormValues } from './profile-update.schema';

export function ProfileUpdateContainer() {
  const router = useRouter();
  const { user, updateProfile } = useAuth();
  const [loading, setLoading] = useState(false);

  const initialValues: ProfileUpdateFormValues = {
    name: user?.name ?? '',
    email: user?.email ?? '',
  };

  async function handleSubmit(values: ProfileUpdateFormValues) {
    try {
      setLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 300));
      updateProfile(values);
      router.back();
    } finally {
      setLoading(false);
    }
  }

  return (
    <Screen title="Update Profile" subtitle="Contoh page detail tanpa tab menu.">
      <ProfileUpdateForm initialValues={initialValues} loading={loading} onSubmit={handleSubmit} />
      <TextMuted>Perubahan disimpan ke auth provider dummy supaya page profile ikut berubah.</TextMuted>
      <Button label="Batal" variant="secondary" onPress={() => router.back()} />
    </Screen>
  );
}
