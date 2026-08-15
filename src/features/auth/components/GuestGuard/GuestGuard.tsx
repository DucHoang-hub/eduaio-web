import { Navigate, Outlet } from 'react-router';

import { HomePaths } from '@/features/home';

import { useAuthStore } from '../../stores/auth.store';

const GuestGuard = () => {
  const accessToken = useAuthStore(state => state.accessToken);

  if (accessToken) {
    return <Navigate to={HomePaths.HOME} replace />;
  }

  return <Outlet />;
};

export default GuestGuard;
