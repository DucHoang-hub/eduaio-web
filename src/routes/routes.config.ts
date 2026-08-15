import { AUTH_ROUTES } from '@/features/auth';
import { HOME_ROUTES } from '@/features/home';
import { MEMBER_ROUTES } from '@/features/member';

export const LIST_ROUTES = [...HOME_ROUTES, ...AUTH_ROUTES, ...MEMBER_ROUTES];
