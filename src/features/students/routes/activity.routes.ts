import { lazy } from 'react';

import type { RouteItemDef } from '@/types/routes.types';

import { ActivityPaths } from '../constants';

const ACTIVITY_SCREEN: RouteItemDef = {
  id: 'ACTIVITY',
  path: ActivityPaths.ACTIVITY,
  Component: lazy(() => import('../screens/ActivityScreen')),
  auth: true,
};

export const STUDENT_ROUTES = [ACTIVITY_SCREEN];
