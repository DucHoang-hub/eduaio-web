import { lazy } from 'react';

import type { RouteItemDef } from '@/types/routes.types';

import { HomePaths } from '../constants';

const HOME_SCREEN: RouteItemDef = {
  id: 'HOME',
  path: HomePaths.HOME,
  Component: lazy(() => import('@/features/admin/home/screens/HomeScreen')),
  auth: true,
  roles: ['ADMIN'],
};

export const HOME_ROUTES = [HOME_SCREEN];
