import { serviceConfig } from '@/services/config';
import type { LoginInput, LoginResult, RefreshSessionResult } from './auth.types';

export async function loginWithGraphql(input: LoginInput): Promise<LoginResult> {
  // Ganti ke graphqlRequest(...) saat backend GraphQL siap.
  await new Promise((resolve) => setTimeout(resolve, 300));

  return {
    accessToken: 'dummy-graphql-token',
    refreshToken: 'dummy-graphql-refresh-token',
    user: {
      name: 'Sidr Dummy',
      email: input.email,
      role: `Owner (${serviceConfig.transport.toUpperCase()})`,
    },
  };
}

export async function refreshSessionWithGraphql(refreshToken: string): Promise<RefreshSessionResult> {
  await new Promise((resolve) => setTimeout(resolve, 250));

  return {
    accessToken: `${refreshToken}-next-access`,
    refreshToken: `${refreshToken}-next-refresh`,
  };
}
