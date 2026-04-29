import type { AuthUser } from '@/services/auth/auth.types';

export type SessionTokens = {
  accessToken: string;
  refreshToken: string;
};

export type SessionState = SessionTokens & {
  user?: AuthUser | null;
};
