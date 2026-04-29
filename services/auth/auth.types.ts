export type AuthUser = {
  name: string;
  email: string;
  role: string;
};

export type LoginInput = {
  email: string;
  password: string;
};

export type LoginResult = {
  accessToken: string;
  refreshToken: string;
  user: AuthUser;
};

export type RefreshSessionResult = {
  accessToken: string;
  refreshToken: string;
};
