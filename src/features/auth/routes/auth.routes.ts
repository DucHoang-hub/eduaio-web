import { lazy } from 'react';

import { AuthLayout } from '@/layouts';
import type { RouteItemDef } from '@/types/routes.types';

import { AuthPaths } from '../constants';

const LOGIN_SCREEN: RouteItemDef = {
  id: 'LOGIN',
  path: AuthPaths.LOGIN,
  Component: lazy(
    () => import('@/features/auth/screens/LoginScreen/LoginScreen')
  ),
  layout: AuthLayout,
};

export const AUTH_ROUTES = [LOGIN_SCREEN];
