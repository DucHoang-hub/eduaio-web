import { lazy } from 'react';

import type { RouteItemDef } from '@/types/routes.types';

import { ClassPaths } from '../constants';

const CLASS_SCREEN: RouteItemDef = {
  id: 'CLASS',
  path: ClassPaths.CLASS,
  Component: lazy(() => import('../screens/ClassScreen')),
  auth: true,
};

export const ACTIVITY_ROUTES = [CLASS_SCREEN];
