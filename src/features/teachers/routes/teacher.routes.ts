import { lazy } from 'react';

import type { RouteItemDef } from '@/types/routes.types';

import { TeacherPaths } from '../constants';

const HOME_SCREEN: RouteItemDef = {
  id: 'HOME',
  path: TeacherPaths.HOME,
  Component: lazy(() => import('../screens/Home/HomeScreen')),
  auth: true,
};
const CLASS_SCREEN: RouteItemDef = {
  id: 'CLASS',
  path: TeacherPaths.CLASS,
  Component: lazy(() => import('../screens/Class/ClassScreen')),
  auth: true,
};
const CREATE_CLASS_SCREEN: RouteItemDef = {
  id: 'CREATE_CLASS',
  path: TeacherPaths.CREATE_CLASS,
  Component: lazy(() => import('../screens/Home/CreateClassScreen')),
  auth: true,
};
const LIST_STUDENT_CLASS_SCREEN: RouteItemDef = {
  id: 'LIST_STUDENT_CLASS',
  path: TeacherPaths.LIST_STUDENT_CLASS,
  Component: lazy(() => import('../screens/Class/StudentListScreen')),
  auth: true,
};
const MATERIAL_SCREEN: RouteItemDef = {
  id: 'MATERIAL',
  path: TeacherPaths.MATERIAL,
  Component: lazy(() => import('../screens/MaterialScreen')),
  auth: true,
};
const GRADE_SCREEN: RouteItemDef = {
  id: 'GRADE',
  path: TeacherPaths.GRADE,
  Component: lazy(() => import('../screens/TrackGradeScreen')),
  auth: true,
};
const CHATBOT_SCREEN: RouteItemDef = {
  id: 'CHATBOT',
  path: TeacherPaths.CHATBOT,
  Component: lazy(() => import('../screens/ChatbotScreen')),
  auth: true,
};

export const TEACHER_ROUTES = [
  HOME_SCREEN,
  CREATE_CLASS_SCREEN,
  CLASS_SCREEN,
  LIST_STUDENT_CLASS_SCREEN,
  MATERIAL_SCREEN,
  GRADE_SCREEN,
  CHATBOT_SCREEN,
];
