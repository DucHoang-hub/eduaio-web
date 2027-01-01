import { lazy } from 'react';

import type { RouteItemDef } from '@/types/routes.types';

import { WorkspacePaths } from '../constants';

const WORKSPACE_BOARD_SCREEN: RouteItemDef = {
  id: 'WORKSPACE_BOARD',
  path: WorkspacePaths.BOARD,
  Component: lazy(
    () => import('../screens/WorkspaceBoardScreen/WorkspaceBoardScreen')
  ),
  auth: true,
  roles: ['ADMIN', 'TEACHER', 'STUDENT'],
};

const WORKSPACE_CALENDAR_SCREEN: RouteItemDef = {
  id: 'WORKSPACE_CALENDAR',
  path: WorkspacePaths.CALENDAR,
  Component: lazy(
    () => import('../screens/WorkspaceCalendarScreen/WorkspaceCalendarScreen')
  ),
  auth: true,
  roles: ['ADMIN', 'TEACHER', 'STUDENT'],
};

export const WORKSPACE_ROUTES = [
  WORKSPACE_BOARD_SCREEN,
  WORKSPACE_CALENDAR_SCREEN,
];
