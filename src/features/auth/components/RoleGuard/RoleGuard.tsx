import { type FC, type ReactNode, useEffect } from 'react';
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
  const role = useAuthStore(state => state.role);
  const user = useAuthStore(state => state.user);
  const logout = useAuthStore(state => state.logout);
  const location = useLocation();

  const hasRoleRestriction = Boolean(allowedRoles && allowedRoles.length > 0);
  const hasSessionIdentity = Boolean(role || user);
  const currentRole = role ?? (user?.isAdmin ? 'ADMIN' : null);
  const isAllowed =
    !hasRoleRestriction ||
    (currentRole ? allowedRoles!.includes(currentRole) : false);
  const fallbackPath = getDefaultPathForRole(currentRole);

  // Tránh lặp điều hướng nếu fallbackPath trùng với location hiện tại
  const shouldResetSession =
    hasRoleRestriction &&
    (!hasSessionIdentity || (!isAllowed && location.pathname === fallbackPath));

  useEffect(() => {
    if (shouldResetSession) {
      logout();
    }
  }, [shouldResetSession, logout]);

  if (shouldResetSession) {
    return <Navigate to={AuthPaths.LOGIN} replace />;
  }

  if (!isAllowed) {
    return <Navigate to={fallbackPath} replace />;
  }

  return children ? <>{children}</> : <Outlet />;
};

export default RoleGuard;
