import { lazy } from 'react';

import type { RouteItemDef } from '@/types/routes.types';

import { MonthlyReportPaths } from '../constants';

const TEACHER_MONTHLY_REPORT_SCREEN: RouteItemDef = {
  id: 'TEACHER_MONTHLY_REPORT',
  path: MonthlyReportPaths.TEACHER_REPORT,
  Component: lazy(
    () =>
      import('../screens/TeacherMonthlyReportScreen/TeacherMonthlyReportScreen')
  ),
  auth: true,
  roles: ['ADMIN', 'TEACHER'],
};

const PARENT_MONTHLY_REPORT_SCREEN: RouteItemDef = {
  id: 'PARENT_MONTHLY_REPORT',
  path: MonthlyReportPaths.PARENT_REPORT,
  Component: lazy(
    () =>
      import('../screens/ParentMonthlyReportScreen/ParentMonthlyReportScreen')
  ),
  auth: true,
  roles: ['ADMIN', 'TEACHER', 'PARENT'],
};

export const MONTHLY_REPORT_ROUTES = [
  TEACHER_MONTHLY_REPORT_SCREEN,
  PARENT_MONTHLY_REPORT_SCREEN,
];
