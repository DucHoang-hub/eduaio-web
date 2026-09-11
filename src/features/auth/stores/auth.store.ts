import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import type { AuthLoginResponse, UserDetail, UserRole } from '@/features/auth';

export type Role = UserRole['code'];

type AuthState = {
  user: UserDetail | null;
  accessToken: string | null;
  role: Role | null;
  isAuthenticated: boolean;

  setAuth: (user: AuthLoginResponse) => void;
  logout: () => void;
};

export const useAuthStore = create<AuthState>()(
  persist(
    set => ({
      user: null,
      accessToken: null,
      role: null,
      isAuthenticated: false,
      setAuth: user =>
        set({
          user: user.user,
          accessToken: user.accessToken,
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          role: (user.user as any)?.role ?? user.user.roles?.[0]?.code ?? null,
          isAuthenticated: true,
        }),
      logout: () => {
        set({
          accessToken: null,
          user: null,
          role: null,
          isAuthenticated: false,
        });
        useAuthStore.persist.clearStorage();
      },
    }),
    {
      name: 'auth',
      partialize: state => ({
        accessToken: state.accessToken,
        user: state.user,
        role: state.role,
        isAuthenticated: state.isAuthenticated,
      }),
      storage: createJSONStorage(() => localStorage),
    }
  )
);
