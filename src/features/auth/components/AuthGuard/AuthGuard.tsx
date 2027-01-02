import { Spin } from 'antd';
import { type FC } from 'react';
import { Navigate, Outlet, useLocation } from 'react-router';

import { AuthPaths, useAuthStore } from '../../';

const AuthGuard: FC = () => {
  const accessToken = useAuthStore(state => state.accessToken);
  const authInitialized = useAuthStore(state => state.authInitialized);
  const location = useLocation();

  if (!authInitialized) {
    return (
      <div className="flex min-h-screen w-full items-center justify-center">
        <Spin size="large" />
      </div>
    );
  }

  if (!accessToken) {
    return <Navigate to={AuthPaths.LOGIN} replace state={{ from: location }} />;
  }

  return <Outlet />;
};

export default AuthGuard;
