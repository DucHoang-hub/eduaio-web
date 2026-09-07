import { lazy } from 'react';

import type { RouteItemDef } from '@/types/routes.types';

import { MemberPaths } from '../constants';

const MEMBER_LIST_SCREEN: RouteItemDef = {
  id: 'MEMBER_LIST',
  path: MemberPaths.MEMBER,
  Component: lazy(
    () => import('@/features/admin/member/screens/MemberListScreen')
  ),
  auth: true,
};

const MEMBER_DETAIL_SCREEN: RouteItemDef = {
  id: 'MEMBER_DETAIL',
  path: MemberPaths.MEMBER_DETAIL,
  Component: lazy(
    () => import('@/features/admin/member/screens/MemberDetailScreen')
  ),
  auth: true,
};

export const MEMBER_ROUTES = [MEMBER_LIST_SCREEN, MEMBER_DETAIL_SCREEN];
