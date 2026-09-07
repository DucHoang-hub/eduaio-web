import type { CardTheme } from '../types/member.types';

export const MEMBER_ENDPOINT_OPERATION = {
  SEGMENT: 'segment',
  TIER: 'tier',
  JOINED_STATUS: 'joined_status',
  JOINED_CHANNEL: 'joined_channel',
} as const;

export const membershipThemes = {
  blue: {
    card: 'bg-blue-50 border-blue-100',
    title: 'text-blue-600',
    value: 'text-blue-800',
    description: 'text-blue-500',
  },

  green: {
    card: 'bg-emerald-50 border-emerald-100',
    title: 'text-emerald-700',
    value: 'text-emerald-900',
    description: 'text-emerald-500',
  },

  red: {
    card: 'bg-red-50 border-red-100',
    title: 'text-red-600',
    value: 'text-red-700',
  },

  orange: {
    card: 'bg-orange-50 border-orange-100',
    title: 'text-orange-600',
    value: 'text-orange-700',
  },

  purple: {
    card: 'bg-violet-50 border-violet-100',
    title: 'text-violet-600',
    value: 'text-violet-700',
  },
} satisfies Record<string, CardTheme>;

export const MEMBER_STATUS = {
  JOINED: 'JOINED',
  PENDING: 'PENDING',
} as const;
