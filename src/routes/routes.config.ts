import { lazy } from 'react';

import { ACTIVITY_ROUTES } from '@/features/admin/activity';
import { HOME_ROUTES } from '@/features/admin/home';
import { MEMBER_ROUTES } from '@/features/admin/member';
import { PERMISSION_ROUTES } from '@/features/admin/permission';
import { REPORT_ROUTES } from '@/features/admin/report';
import { AUTH_ROUTES } from '@/features/auth';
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

export const LIST_ROUTES = [
  ...HOME_ROUTES,
  ...AUTH_ROUTES,
  ...MEMBER_ROUTES,
  ...PERMISSION_ROUTES,
  ...ACTIVITY_ROUTES,
  ...REPORT_ROUTES,
  NOTIFY_ROUTE,
  QUESTION_ROUTE,
];
