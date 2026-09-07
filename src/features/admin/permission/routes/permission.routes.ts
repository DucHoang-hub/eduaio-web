import { lazy } from 'react';

import type { RouteItemDef } from '@/types/routes.types';

import { PermissionPaths } from '../constants';

const PERMISSION_LIST_SCREEN: RouteItemDef = {
  id: 'MEMBER_LIST',
  path: PermissionPaths.PERMISSION,
  Component: lazy(
    () => import('@/features/admin/permission/screens/ListPermissionScreen')
  ),
  auth: true,
};

export const PERMISSION_ROUTES = [PERMISSION_LIST_SCREEN];
