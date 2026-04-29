import { getApiTransport } from '@/services/config';
import { setSession } from '@/services/session';

import { loginWithGraphql, refreshSessionWithGraphql } from './auth.graphql';
import { loginWithRest, refreshSessionWithRest } from './auth.rest';
import type { LoginInput, LoginResult, RefreshSessionResult } from './auth.types';

async function login(input: LoginInput): Promise<LoginResult> {
  const transport = getApiTransport();

  const result = transport === 'graphql' ? await loginWithGraphql(input) : await loginWithRest(input);

  await setSession({
    accessToken: result.accessToken,
    refreshToken: result.refreshToken,
    user: result.user,
  });

  return result;
}

async function refreshSession(refreshToken: string): Promise<RefreshSessionResult> {
  const transport = getApiTransport();
  return transport === 'graphql'
    ? refreshSessionWithGraphql(refreshToken)
    : refreshSessionWithRest(refreshToken);
}

export const authService = {
  login,
  refreshSession,
};
