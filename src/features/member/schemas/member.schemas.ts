import { DEFAULT_VALUE } from '@/constants/app.constants';

import type { QuerySearchMember } from '../types/member.types';

export const initSearchMemberValues: QuerySearchMember = {
  page: 1,
  perPage: 20,
  filterName: '',
  filterPhone: '',
  filterIdCard: '',
  filterMemberId: '',
  filterJoinedStatus: DEFAULT_VALUE.ALL,
  filterJoinedChannel: DEFAULT_VALUE.ALL,
};
