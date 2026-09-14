import { lazy } from 'react';

import type { RouteItemDef } from '@/types/routes.types';

import { StudentPaths } from '../constants';

const STUDENT_SCREEN: RouteItemDef = {
  id: 'STUDENT',
  path: StudentPaths.STUDENT,
  Component: lazy(() => import('../screens/StudentScreen')),
  auth: true,
};

export const PERMISSION_ROUTES = [STUDENT_SCREEN];
