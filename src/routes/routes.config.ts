import { lazy } from 'react';

import { ACTIVITY_ROUTES } from '@/features/activity';
import { AUTH_ROUTES } from '@/features/auth';
import { HOME_ROUTES } from '@/features/home';
import { MEMBER_ROUTES } from '@/features/member';
import { PERMISSION_ROUTES } from '@/features/permission';
import { REPORT_ROUTES } from '@/features/report';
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
