import { lazy } from 'react';

import AuthLayout from '@/layouts/AuthLayout';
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

const REGISTER_SCREEN: RouteItemDef = {
  id: 'REGISTER',
  path: AuthPaths.REGISTER,
  Component: lazy(
    () => import('@/features/auth/screens/RegisterScreen/RegisterScreen')
  ),
  layout: AuthLayout,
};

export const AUTH_ROUTES = [LOGIN_SCREEN, REGISTER_SCREEN];
