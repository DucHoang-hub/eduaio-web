import { Spin } from 'antd';
import { lazy, Suspense } from 'react';
import { useRoutes } from 'react-router';

import AuthGuard from '@/features/auth/components/AuthGuard/AuthGuard';
import GuestGuard from '@/features/auth/components/GuestGuard/GuestGuard';
import DefaultLayout from '@/layouts/DefaultLayout';
import { LIST_ROUTES } from '@/routes/routes.config';
import type { RouteItemDef } from '@/types/routes.types';

const NotFound = lazy(() => import('@/components/NotFound/NotFound'));

const createRoute = (route: RouteItemDef) => {
  const Layout = route.layout ?? DefaultLayout;
  const Page = route.Component ?? NotFound;

  return {
    path: route.path,
    element: <Layout />,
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
