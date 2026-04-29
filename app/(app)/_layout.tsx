import { Redirect, Stack } from 'expo-router';

import { useAuth } from '@/providers/auth';

export default function PrivateLayout() {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Redirect href="/login" />;
  }

  return <Stack screenOptions={{ headerShown: false }} />;
}
