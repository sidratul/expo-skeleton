import AsyncStorage from '@react-native-async-storage/async-storage';

import type { SessionState } from './session.types';

const SESSION_STORAGE_KEY = 'expo-skeleton.session';

export async function readSessionStorage(): Promise<SessionState | null> {
  const rawValue = await AsyncStorage.getItem(SESSION_STORAGE_KEY);
  if (!rawValue) {
    return null;
  }

  try {
    return JSON.parse(rawValue) as SessionState;
  } catch {
    return null;
  }
}

export async function writeSessionStorage(session: SessionState | null) {
  if (!session) {
    await AsyncStorage.removeItem(SESSION_STORAGE_KEY);
    return;
  }

  await AsyncStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session));
}
