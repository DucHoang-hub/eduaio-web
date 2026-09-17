import { Navigate, Outlet, useLocation } from 'react-router';

import { AuthPaths } from '../../constants';
import { getDefaultPathForRole, useAuthStore } from '../../stores/auth.store';

const GuestGuard = () => {
  const accessToken = useAuthStore(state => state.accessToken);
  const role = useAuthStore(state => state.role);
  const user = useAuthStore(state => state.user);
  const location = useLocation();

  if (
    location.pathname === AuthPaths.LOGIN ||
    location.pathname === AuthPaths.REGISTER
  ) {
    return <Outlet />;
  }

  if (accessToken) {
    // Nếu có token nhưng không có user/role hợp lệ, xóa session hỏng
    if (!role && !user) {
      useAuthStore.getState().logout();
      return <Outlet />;
    }

    const fromPath = location.state?.from?.pathname;
    const currentRole = role ?? (user?.isAdmin ? 'ADMIN' : null);

    const isFromAdminOnly = fromPath === '/' && currentRole !== 'ADMIN';
    const isValidFrom = fromPath && !isFromAdminOnly && fromPath !== '/login';
    const targetPath = isValidFrom
      ? fromPath
      : getDefaultPathForRole(currentRole);

    if (targetPath && targetPath !== location.pathname) {
      return <Navigate to={targetPath} replace />;
    }
  }

  return <Outlet />;
};

export default GuestGuard;
