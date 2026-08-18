import { ACTIVITY_ROUTES } from '@/features/activity';
import { AUTH_ROUTES } from '@/features/auth';
import { HOME_ROUTES } from '@/features/home';
import { MEMBER_ROUTES } from '@/features/member';
import { PERMISSION_ROUTES } from '@/features/permission';
import { REPORT_ROUTES } from '@/features/report';

export const LIST_ROUTES = [
  ...HOME_ROUTES,
  ...AUTH_ROUTES,
  ...MEMBER_ROUTES,
  ...PERMISSION_ROUTES,
  ...ACTIVITY_ROUTES,
  ...REPORT_ROUTES,
];
