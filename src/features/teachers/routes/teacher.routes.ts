import { lazy } from 'react';

import type { RouteItemDef } from '@/types/routes.types';

import { TeacherPaths } from '../constants';

const HOME_SCREEN: RouteItemDef = {
  id: 'HOME',
  path: TeacherPaths.HOME,
  Component: lazy(() => import('../screens/HomeScreen')),
  auth: true,
};
const CLASS_SCREEN: RouteItemDef = {
  id: 'CLASS',
  path: TeacherPaths.CLASS,
  Component: lazy(() => import('../screens/ClassScreen')),
  auth: true,
};
const MATERIAL_SCREEN: RouteItemDef = {
  id: 'MATERIAL',
  path: TeacherPaths.MATERIAL,
  Component: lazy(() => import('../screens/MaterialScreen')),
  auth: true,
};
const STUDENT_SCREEN: RouteItemDef = {
  id: 'STUDENT',
  path: TeacherPaths.STUDENT,
  Component: lazy(() => import('../screens/StudentScreen')),
  auth: true,
};
const CHATBOT_SCREEN: RouteItemDef = {
  id: 'CHATBOT',
  path: TeacherPaths.CHATBOT,
  Component: lazy(() => import('../screens/ChatbotScreen')),
  auth: true,
};
const ACTIVITY_SCREEN: RouteItemDef = {
  id: 'ACTIVITY',
  path: TeacherPaths.ACTIVITY,
  Component: lazy(() => import('../screens/ActivityScreen')),
  auth: true,
};

export const TEACHER_ROUTES = [
  HOME_SCREEN,
  CLASS_SCREEN,
  MATERIAL_SCREEN,
  STUDENT_SCREEN,
  CHATBOT_SCREEN,
  ACTIVITY_SCREEN,
];
