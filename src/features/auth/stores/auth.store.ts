import { create } from 'zustand';

import { queryClient } from '@/api/queryClient';
import { ROLE_DEFAULT_PATH } from '@/constants/path.constants';
import type { AuthLoginResponse, UserDetail, UserRole } from '@/features/auth';

export type Role = UserRole['code'];

const LEGACY_AUTH_STORAGE_KEY = 'auth';

const clearLegacyAuthStorage = (): void => {
  try {
    localStorage.removeItem(LEGACY_AUTH_STORAGE_KEY);
  } catch {
    // ignore
  }
};

// Purge any legacy tokens previously persisted in localStorage
clearLegacyAuthStorage();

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
  authInitialized: boolean;

  setAuth: (user: AuthLoginResponse) => void;
  setAccessToken: (accessToken: string | null) => void;
  setUser: (user: UserDetail | null, permissions?: string[]) => void;
  setAuthInitialized: (ready: boolean) => void;
  logout: () => void;
};

export const useAuthStore = create<AuthState>()(set => ({
  user: null,
  accessToken: null,
  refreshToken: null,
  role: null,
  roles: [],
  permissions: [],
  isAuthenticated: false,
  authInitialized: false,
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
      authInitialized: true,
    });
  },
  setAccessToken: accessToken => {
    set(prev => ({
      accessToken,
      isAuthenticated: accessToken ? prev.isAuthenticated : false,
    }));
  },
  setUser: (user, permissions) => {
    set(prev => {
      if (!user) {
        return {
          user: null,
          role: null,
          roles: [],
          permissions: [],
          isAuthenticated: false,
        };
      }

      const mergedUser = prev.user ? { ...prev.user, ...user } : user;
      const { role, roles } = extractUserRoles(mergedUser);

      return {
        user: mergedUser,
        role: role ?? prev.role,
        roles: roles.length > 0 ? roles : prev.roles,
        permissions: Array.isArray(permissions)
          ? permissions
          : prev.permissions,
        isAuthenticated: Boolean(prev.accessToken),
      };
    });
  },
  setAuthInitialized: ready => {
    set({ authInitialized: ready });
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
    clearLegacyAuthStorage();
    queryClient.clear();
    try {
      localStorage.removeItem('teacher_classes_storage');
      localStorage.removeItem('eduaio_workspace_storage');
      localStorage.removeItem('eduaio_monthly_reports_storage');
    } catch {
      // ignore
    }
  },
}));
