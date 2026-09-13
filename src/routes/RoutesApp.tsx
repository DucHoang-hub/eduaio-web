import { Spin } from 'antd';
import { lazy, Suspense } from 'react';
import { useRoutes } from 'react-router';

import AuthGuard from '@/features/auth/components/AuthGuard/AuthGuard';
import GuestGuard from '@/features/auth/components/GuestGuard/GuestGuard';
import RoleGuard from '@/features/auth/components/RoleGuard/RoleGuard';
import AdminLayout from '@/layouts/AdminLayout';
import { LIST_ROUTES } from '@/routes/routes.config';
import type { RouteItemDef } from '@/types/routes.types';

const NotFound = lazy(() => import('@/components/NotFound/NotFound'));

const createRoute = (route: RouteItemDef) => {
  const Layout = route.layout ?? AdminLayout;
  const Page = route.Component ?? NotFound;

  const content = (
    <Suspense fallback={<Spin fullscreen />}>
      <Page />
    </Suspense>
  );

  return {
    path: route.path,
    element: route.auth ? (
      <RoleGuard allowedRoles={route.roles}>
        <Layout />
      </RoleGuard>
    ) : (
      <Layout />
    ),
    children: [
      {
        index: true,
        element: content,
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
      element: <GuestGuard />,
      children: guestRoutes,
    },
    {
      element: <AuthGuard />,
      children: protectedRoutes,
    },
    {
      path: '*',
      element: <NotFound />,
    },
  ]);
};

export default RoutesApp;
