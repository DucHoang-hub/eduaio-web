import { lazy } from 'react';

import type { RouteItemDef } from '@/types/routes.types';

import { MaterialPaths } from '../constants';

const MATERIAL_SCREEN: RouteItemDef = {
  id: 'MATERIAL',
  path: MaterialPaths.MATERIAL,
  Component: lazy(() => import('../screens/MaterialScreen')),
  auth: true,
};

export const ACTIVITY_ROUTES = [MATERIAL_SCREEN];
