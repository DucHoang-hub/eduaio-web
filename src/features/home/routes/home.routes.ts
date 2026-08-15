import { lazy } from 'react';

import type { RouteItemDef } from '@/types/routes.types';

import { HomePaths } from '../constants';

const HOME_SCREEN: RouteItemDef = {
  id: 'HOME',
  path: HomePaths.HOME,
  Component: lazy(() => import('@/features/home/screens/HomeScreen')),
  auth: true,
};

export const HOME_ROUTES = [HOME_SCREEN];
