import { lazy } from 'react';

import type { RouteItemDef } from '@/types/routes.types';

import { UserPaths } from '../constants';

const USER_SCREEN: RouteItemDef = {
  id: 'MEMBER_LIST',
  path: UserPaths.USER,
  Component: lazy(() => import('@/features/admin/user/screens/UserScreen')),
  auth: true,
};

export const USER_ROUTES = [USER_SCREEN];
