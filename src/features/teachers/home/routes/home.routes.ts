import { lazy } from 'react';

import TeacherLayout from '@/layouts/TeacherLayout';
import type { RouteItemDef } from '@/types/routes.types';

import { HomePaths } from '../constants';

const HOME_SCREEN: RouteItemDef = {
  id: 'TEACHER_HOME',
  path: HomePaths.HOME,
  Component: lazy(() => import('../screens/HomeScreen')),
  layout: TeacherLayout,
  auth: true,
  roles: ['TEACHER'],
};

export const TEACHER_HOME_ROUTES = [HOME_SCREEN];
