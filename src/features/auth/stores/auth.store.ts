import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { queryClient } from '@/api/queryClient';
import { ROLE_DEFAULT_PATH } from '@/constants/path.constants';
import type { AuthLoginResponse, UserDetail, UserRole } from '@/features/auth';
import { isTokenExpired } from '@/utils/token.utils';

export type Role = UserRole['code'];

export const extractUserRoles = (
  user: UserDetail | null
): { role: Role | null; roles: Role[] } => {
  if (!user) return { role: null, roles: [] };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const directRole = (user as any)?.role;
  const userRolesList =
    user.roles && Array.isArray(user.roles) ? user.roles.map(r => r.code) : [];

  const roles: Role[] = directRole
    ? Array.from(new Set([directRole, ...userRolesList]))
    : userRolesList.length > 0
      ? userRolesList
      : user.isAdmin
        ? ['ADMIN']
        : [];

  const primaryRole: Role | null =
    directRole || roles[0] || (user.isAdmin ? 'ADMIN' : null);

  return { role: primaryRole, roles };
};

export const getDefaultPathForRole = (role: Role | null): string => {
  if (!role) return '/login';
  return ROLE_DEFAULT_PATH[role] || '/login';
};

type AuthState = {
  user: UserDetail | null;
  accessToken: string | null;
  refreshToken: string | null;
  role: Role | null;
  roles: Role[];
  permissions: string[];
  isAuthenticated: boolean;

  setAuth: (user: AuthLoginResponse) => void;
  logout: () => void;
};

export const useAuthStore = create<AuthState>()(
  persist(
    set => ({
      user: null,
      accessToken: null,
      refreshToken: null,
      role: null,
      roles: [],
      permissions: [],
      isAuthenticated: false,
      setAuth: user => {
        const { role, roles } = extractUserRoles(user.user);
        queryClient.clear();
        set({
          user: user.user,
          accessToken: user.accessToken,
          refreshToken: user.refreshToken ?? null,
          role,
          roles,
          permissions: user.permissionCodes ?? [],
          isAuthenticated: true,
        });
      },
      logout: () => {
        set({
          accessToken: null,
          refreshToken: null,
          user: null,
          role: null,
          roles: [],
          permissions: [],
          isAuthenticated: false,
        });
        useAuthStore.persist.clearStorage();
        queryClient.clear();
        try {
          localStorage.removeItem('teacher_classes_storage');
          localStorage.removeItem('eduaio_workspace_storage');
          localStorage.removeItem('eduaio_monthly_reports_storage');
        } catch {
          // ignore
        }
      },
    }),
    {
      name: 'auth',
      partialize: state => ({
        accessToken: state.accessToken,
        refreshToken: state.refreshToken,
        user: state.user,
        role: state.role,
        roles: state.roles,
        permissions: state.permissions,
        isAuthenticated: state.isAuthenticated,
      }),
      onRehydrateStorage: () => state => {
        if (state?.accessToken && isTokenExpired(state.accessToken)) {
          state.logout();
          return;
        }

        if (state && state.user && (!state.role || !state.roles?.length)) {
          const { role, roles } = extractUserRoles(state.user);
          state.role = role;
          state.roles = roles;
        }
      },
      storage: createJSONStorage(() => localStorage),
    }
  )
);
