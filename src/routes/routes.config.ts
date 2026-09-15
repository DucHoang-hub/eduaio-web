import { AUTH_ROUTES } from '@/features/auth';
import { PARENT_ROUTES } from '@/features/parents';
import { STUDENT_ROUTES } from '@/features/students';
import { TEACHER_ROUTES } from '@/features/teachers';

export const LIST_ROUTES = [
  ...AUTH_ROUTES,
  ...TEACHER_ROUTES,
  ...STUDENT_ROUTES,
  ...PARENT_ROUTES,
];
