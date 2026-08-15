import { type FC } from 'react';
import { Navigate, Outlet, useLocation } from 'react-router';

import { AuthPaths, useAuthStore } from '../../';

const AuthGuard: FC = () => {
  const accessToken = useAuthStore(state => state.accessToken);
  const location = useLocation();

  if (!accessToken) {
    return <Navigate to={AuthPaths.LOGIN} replace state={{ from: location }} />;
  }

  return <Outlet />;
};

export default AuthGuard;
