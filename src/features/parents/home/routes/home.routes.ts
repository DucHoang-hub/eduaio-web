import { lazy } from 'react';

import StudentLayout from '@/layouts/StudentLayout';
import type { RouteItemDef } from '@/types/routes.types';

import { HomePaths } from '../constants';

const HOME_SCREEN: RouteItemDef = {
  id: 'STUDENT_HOME',
  path: HomePaths.HOME,
  Component: lazy(() => import('../screens/HomeScreen')),
  layout: StudentLayout,
  auth: true,
  roles: ['STUDENT'],
};

export const STUDENT_HOME_ROUTES = [HOME_SCREEN];
