import { lazy } from 'react';

import { ACTIVITY_ROUTES } from '@/features/admin/activity';
import { HOME_ROUTES as ADMIN_HOME_ROUTES } from '@/features/admin/home';
import { MEMBER_ROUTES } from '@/features/admin/member';
import { PERMISSION_ROUTES } from '@/features/admin/permission';
import { REPORT_ROUTES } from '@/features/admin/report';
import { AUTH_ROUTES } from '@/features/auth';
import { STUDENT_HOME_ROUTES } from '@/features/students/home';
import { TEACHER_HOME_ROUTES } from '@/features/teachers/home';
import type { RouteItemDef } from '@/types/routes.types';

const NOTIFY_ROUTE: RouteItemDef = {
  id: 'NOTIFY',
  path: '/notify',
  Component: lazy(() => import('@/components/AppNoticfy/AppNotify')),
  auth: true,
};

const QUESTION_ROUTE: RouteItemDef = {
  id: 'QUESTION',
  path: '/question',
  Component: lazy(() => import('@/components/AppQuestion/AppQuestion')),
  auth: true,
};

const ADMIN_ROUTES: RouteItemDef[] = [
  ...ADMIN_HOME_ROUTES,
  ...MEMBER_ROUTES,
  ...PERMISSION_ROUTES,
  ...ACTIVITY_ROUTES,
  ...REPORT_ROUTES,
].map(route => ({
  ...route,
  roles: route.roles ?? ['ADMIN'],
}));

export const LIST_ROUTES = [
  ...AUTH_ROUTES,
  ...ADMIN_ROUTES,
  ...TEACHER_HOME_ROUTES,
  ...STUDENT_HOME_ROUTES,
  NOTIFY_ROUTE,
  QUESTION_ROUTE,
];
