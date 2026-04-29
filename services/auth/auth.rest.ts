import { serviceConfig } from '@/services/config';
import type { LoginInput, LoginResult, RefreshSessionResult } from './auth.types';

export async function loginWithRest(input: LoginInput): Promise<LoginResult> {
  // Ganti ke restRequest(...) saat backend REST siap.
  await new Promise((resolve) => setTimeout(resolve, 300));

  return {
    accessToken: 'dummy-rest-token',
    refreshToken: 'dummy-rest-refresh-token',
    user: {
      name: 'Sidr Dummy',
      email: input.email,
      role: `Owner (${serviceConfig.transport.toUpperCase()})`,
    },
  };
}

export async function refreshSessionWithRest(refreshToken: string): Promise<RefreshSessionResult> {
  await new Promise((resolve) => setTimeout(resolve, 250));

  return {
    accessToken: `${refreshToken}-next-access`,
    refreshToken: `${refreshToken}-next-refresh`,
  };
}
