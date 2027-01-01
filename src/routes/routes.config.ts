import { AUTH_ROUTES } from '@/features/auth';
import { MONTHLY_REPORT_ROUTES } from '@/features/monthly-report';
import { PARENT_ROUTES } from '@/features/parents';
import { STUDENT_ROUTES } from '@/features/students';
import { TEACHER_ROUTES } from '@/features/teachers';
import { WORKSPACE_ROUTES } from '@/features/workspace';

export const LIST_ROUTES = [
  ...AUTH_ROUTES,
  ...TEACHER_ROUTES,
  ...STUDENT_ROUTES,
  ...PARENT_ROUTES,
  ...WORKSPACE_ROUTES,
  ...MONTHLY_REPORT_ROUTES,
];
