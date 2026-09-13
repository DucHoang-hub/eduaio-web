import { type FC, type ReactNode } from 'react';
import { Navigate, Outlet, useLocation } from 'react-router';

import { AuthPaths } from '@/features/auth/constants';
import {
  getDefaultPathForRole,
  useAuthStore,
} from '@/features/auth/stores/auth.store';

interface RoleGuardProps {
  allowedRoles?: string[];
  children?: ReactNode;
}

const RoleGuard: FC<RoleGuardProps> = ({ allowedRoles, children }) => {
  const { role, user, logout } = useAuthStore();
  const location = useLocation();

  if (allowedRoles && allowedRoles.length > 0) {
    if (!role && !user) {
      logout();
      return <Navigate to={AuthPaths.LOGIN} replace />;
    }

    const currentRole = role ?? (user?.isAdmin ? 'ADMIN' : null);
    const isAllowed = currentRole ? allowedRoles.includes(currentRole) : false;

    if (!isAllowed) {
      const fallbackPath = getDefaultPathForRole(currentRole);
      // Tránh lặp điều hướng nếu fallbackPath trùng với location hiện tại
      if (location.pathname === fallbackPath) {
        logout();
        return <Navigate to={AuthPaths.LOGIN} replace />;
      }
      return <Navigate to={fallbackPath} replace />;
    }
  }

  return children ? <>{children}</> : <Outlet />;
};

export default RoleGuard;
