import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';

import type { AuthUser } from '@/services';
import { clearSession } from '@/services';

type AuthContextValue = {
  isAuthenticated: boolean;
  user: AuthUser | null;
  signIn: (user: AuthUser) => void;
  signOut: () => void;
  updateProfile: (payload: Pick<AuthUser, 'name' | 'email'>) => void;
};

const AuthContext = createContext<AuthContextValue>({
  isAuthenticated: false,
  user: null,
  signIn: () => undefined,
  signOut: () => undefined,
  updateProfile: () => undefined,
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<AuthUser | null>(null);

  const value = useMemo<AuthContextValue>(
    () => ({
      isAuthenticated,
      user,
      signIn: (nextUser) => {
        setIsAuthenticated(true);
        setUser(nextUser);
      },
      signOut: () => {
        setIsAuthenticated(false);
        setUser(null);
        void clearSession();
      },
      updateProfile: (payload) => {
        setUser((currentUser) =>
          currentUser
            ? {
                ...currentUser,
                ...payload,
              }
            : currentUser,
        );
      },
    }),
    [isAuthenticated, user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
