import { lazy } from 'react';

import type { RouteItemDef } from '@/types/routes.types';

import { ReportPaths } from '../constants';

const REPORT_SCREEN: RouteItemDef = {
  id: 'MEMBER_LIST',
  path: ReportPaths.REPORT,
  Component: lazy(() => import('@/features/admin/report/screens/ReportScreen')),
  auth: true,
};

export const REPORT_ROUTES = [REPORT_SCREEN];
