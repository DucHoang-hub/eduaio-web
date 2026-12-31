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

const RootRedirect = () => {
  const accessToken = useAuthStore(state => state.accessToken);
  const role = useAuthStore(state => state.role);
  const user = useAuthStore(state => state.user);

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
  const guestRoutes = LIST_ROUTES.filter(route => !route.auth).map(createRoute);

  const protectedRoutes = LIST_ROUTES.filter(route => route.auth).map(
    createRoute
  );

  return useRoutes([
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
};

export default RoutesApp;
