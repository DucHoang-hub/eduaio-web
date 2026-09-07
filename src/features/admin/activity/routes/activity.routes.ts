import { lazy } from 'react';

import type { RouteItemDef } from '@/types/routes.types';

import { ActivityPaths } from '../constants';

const ACTIVITY_LIST_SCREEN: RouteItemDef = {
  id: 'MEMBER_LIST',
  path: ActivityPaths.ACTIVITY,
  Component: lazy(
    () => import('@/features/admin/activity/screens/ActivityScreen')
  ),
  auth: true,
};

export const ACTIVITY_ROUTES = [ACTIVITY_LIST_SCREEN];
