import { authService } from '@/services/auth';
import { handleUnauthorized } from '@/services/runtime/handlers';

import { readSessionStorage, writeSessionStorage } from './session.storage';
import type { SessionState, SessionTokens } from './session.types';

let memorySession: SessionState | null = null;
let refreshPromise: Promise<SessionTokens | null> | null = null;

async function ensureHydrated() {
  if (memorySession !== null) {
    return;
  }

  memorySession = await readSessionStorage();
}

export async function getSession(): Promise<SessionState | null> {
  await ensureHydrated();
  return memorySession;
}

export async function getAccessToken(): Promise<string | null> {
  const session = await getSession();
  return session?.accessToken ?? null;
}

export async function getRefreshToken(): Promise<string | null> {
  const session = await getSession();
  return session?.refreshToken ?? null;
}

export async function setSession(session: SessionState | null) {
  memorySession = session;
  await writeSessionStorage(session);
}

export async function clearSession() {
  await setSession(null);
}

export async function updateSessionTokens(tokens: SessionTokens) {
  const current = await getSession();
  const nextSession: SessionState = {
    accessToken: tokens.accessToken,
    refreshToken: tokens.refreshToken,
    user: current?.user ?? null,
  };

  await setSession(nextSession);
  return nextSession;
}

export async function refreshSession(): Promise<SessionTokens | null> {
  const refreshToken = await getRefreshToken();
  if (!refreshToken) {
    return null;
  }

  if (!refreshPromise) {
    refreshPromise = (async () => {
      try {
        const tokens = await authService.refreshSession(refreshToken);
        await updateSessionTokens(tokens);
        return tokens;
      } catch {
        await clearSession();
        handleUnauthorized();
        return null;
      } finally {
        refreshPromise = null;
      }
    })();
  }

  return refreshPromise;
}
