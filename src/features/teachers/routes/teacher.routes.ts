import { lazy } from 'react';

import type { RouteItemDef } from '@/types/routes.types';

import { TeacherPaths } from '../constants';

const ACTIVITY_SCREEN: RouteItemDef = {
  id: 'ACTIVITY',
  path: TeacherPaths.ACTIVITY,
  Component: lazy(() => import('../screens/ActivityScreen')),
  auth: true,
};
const CHATBOT_SCREEN: RouteItemDef = {
  id: 'CHATBOT',
  path: TeacherPaths.CHATBOT,
  Component: lazy(() => import('../screens/ActivityScreen')),
  auth: true,
};
const CLASS_SCREEN: RouteItemDef = {
  id: 'CLASS',
  path: TeacherPaths.CLASS,
  Component: lazy(() => import('../screens/ActivityScreen')),
  auth: true,
};
const HOME_SCREEN: RouteItemDef = {
  id: 'HOME',
  path: TeacherPaths.HOME,
  Component: lazy(() => import('../screens/ActivityScreen')),
  auth: true,
};
const MATERIAL_SCREEN: RouteItemDef = {
  id: 'ACTIVITY',
  path: TeacherPaths.MATERIAL,
  Component: lazy(() => import('../screens/ActivityScreen')),
  auth: true,
};
const STUDENT_SCREEN: RouteItemDef = {
  id: 'STUDENT',
  path: TeacherPaths.STUDENT,
  Component: lazy(() => import('../screens/ActivityScreen')),
  auth: true,
};

export const TEACHER_ROUTES = [
  ACTIVITY_SCREEN,
  CHATBOT_SCREEN,
  CLASS_SCREEN,
  HOME_SCREEN,
  MATERIAL_SCREEN,
  STUDENT_SCREEN,
];
