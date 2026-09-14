import { lazy } from 'react';

import type { RouteItemDef } from '@/types/routes.types';

import { ChatPaths } from '../constants';

const CHATBOT_SCREEN: RouteItemDef = {
  id: 'CHATBOT',
  path: ChatPaths.CHAT,
  Component: lazy(() => import('../screens/ChatbotScreen')),
  auth: true,
};

export const REPORT_ROUTES = [CHATBOT_SCREEN];
