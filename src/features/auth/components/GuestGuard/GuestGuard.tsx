import { Spin } from 'antd';
import { useEffect } from 'react';
import { Navigate, Outlet, useLocation } from 'react-router';

import { AuthPaths } from '../../constants';
import { getDefaultPathForRole, useAuthStore } from '../../stores/auth.store';

const GuestGuard = () => {
  const accessToken = useAuthStore(state => state.accessToken);
  const authInitialized = useAuthStore(state => state.authInitialized);
  const role = useAuthStore(state => state.role);
  const user = useAuthStore(state => state.user);
  const logout = useAuthStore(state => state.logout);
  const location = useLocation();

  const hasBrokenSession = Boolean(
    authInitialized && accessToken && !role && !user
  );

  useEffect(() => {
    if (hasBrokenSession) {
      logout();
    }
  }, [hasBrokenSession, logout]);

  if (!authInitialized) {
    return (
      <div className="flex min-h-screen w-full items-center justify-center">
        <Spin size="large" />
      </div>
    );
  }

  if (!accessToken || hasBrokenSession) {
    return <Outlet />;
  }

  const fromPath = (location.state as { from?: { pathname?: string } } | null)
    ?.from?.pathname;
  const currentRole = role ?? (user?.isAdmin ? 'ADMIN' : null);
  const isValidFrom =
    Boolean(fromPath) &&
    fromPath !== AuthPaths.LOGIN &&
    fromPath !== AuthPaths.REGISTER &&
    fromPath !== '/';
  const targetPath = isValidFrom
    ? fromPath!
    : getDefaultPathForRole(currentRole);

  if (targetPath && targetPath !== location.pathname) {
    return <Navigate to={targetPath} replace />;
  }

  return <Outlet />;
};

export default GuestGuard;
