import { lazy } from 'react';

import type { RouteItemDef } from '@/types/routes.types';

import { ActivityPaths } from '../constants';

const ACTIVITY_SCREEN: RouteItemDef = {
  id: 'PARENT_ACTIVITY',
  path: ActivityPaths.ACTIVITY,
  Component: lazy(() => import('../screens/ActivityScreen')),
  auth: true,
  roles: ['ADMIN', 'PARENT'],
};

export const PARENT_ROUTES = [ACTIVITY_SCREEN];
