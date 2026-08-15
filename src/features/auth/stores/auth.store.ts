import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import type { AuthLoginResponse, UserDetail } from '@/features/auth';

type AuthState = {
  user: UserDetail | null;
  accessToken: string | null;

  setAuth: (user: AuthLoginResponse) => void;
  logout: () => void;
};

export const useAuthStore = create<AuthState>()(
  persist(
    set => ({
      user: null,
      accessToken: null,
      setAuth: user =>
        set({
          user: user.user,
          accessToken: user.accessToken,
        }),
      logout: () => {
        set({ accessToken: null, user: null });
        useAuthStore.persist.clearStorage();
      },
    }),
    {
      name: 'auth',
      partialize: state => ({
        accessToken: state.accessToken,
        user: state.user,
      }),
      storage: createJSONStorage(() => localStorage),
    }
  )
);
