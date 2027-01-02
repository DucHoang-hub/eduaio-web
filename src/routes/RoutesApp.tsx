import { Spin } from 'antd';
import { lazy, Suspense } from 'react';
import { Navigate, useRoutes } from 'react-router';

import {
  AuthPaths,
  getDefaultPathForRole,
  useAuthStore,
} from '@/features/auth';
import AuthGuard from '@/features/auth/components/AuthGuard/AuthGuard';
import GuestGuard from '@/features/auth/components/GuestGuard/GuestGuard';
import RoleGuard from '@/features/auth/components/RoleGuard/RoleGuard';
import DefaultLayout from '@/layouts/DefaultLayout';
import { LIST_ROUTES } from '@/routes/routes.config';
import type { RouteItemDef } from '@/types/routes.types';

const NotFound = lazy(() => import('@/components/NotFound/NotFound'));

const AuthLoadingFallback = () => (
  <div className="flex min-h-screen w-full items-center justify-center">
    <Spin size="large" />
  </div>
);

const RootRedirect = () => {
  const accessToken = useAuthStore(state => state.accessToken);
  const authInitialized = useAuthStore(state => state.authInitialized);
  const role = useAuthStore(state => state.role);
  const user = useAuthStore(state => state.user);

  if (!authInitialized) {
    return <AuthLoadingFallback />;
  }

  if (!accessToken) {
    return <Navigate to={AuthPaths.LOGIN} replace />;
  }

  const currentRole = role ?? (user?.isAdmin ? 'ADMIN' : null);
  return <Navigate to={getDefaultPathForRole(currentRole)} replace />;
};

const createRoute = (route: RouteItemDef) => {
  const Layout = route.layout ?? DefaultLayout;
  const Page = route.Component ?? NotFound;
  const layoutElement =
    route.auth && route.roles && route.roles.length > 0 ? (
      <RoleGuard allowedRoles={route.roles}>
        <Layout />
      </RoleGuard>
    ) : (
      <Layout />
    );

  return {
    path: route.path,
    element: layoutElement,
    children: [
      {
        index: true,
        element: (
          <Suspense fallback={<Spin fullscreen />}>
            <Page />
          </Suspense>
        ),
      },
    ],
  };
};

const RoutesApp = () => {
  const authInitialized = useAuthStore(state => state.authInitialized);
  const guestRoutes = LIST_ROUTES.filter(route => !route.auth).map(createRoute);

  const protectedRoutes = LIST_ROUTES.filter(route => route.auth).map(
    createRoute
  );

  const routes = useRoutes([
    {
      path: '/',
      element: <RootRedirect />,
    },
    {
      path: '/home',
      element: <RootRedirect />,
    },
    {
      element: <GuestGuard />,
      children: guestRoutes,
    },
    {
      element: <AuthGuard />,
      children: protectedRoutes,
    },
    {
      path: '*',
      element: (
        <Suspense fallback={<Spin fullscreen />}>
          <NotFound />
        </Suspense>
      ),
    },
  ]);

  if (!authInitialized) {
    return <AuthLoadingFallback />;
  }

  return routes;
};

export default RoutesApp;
