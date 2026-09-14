import { useQuery } from '@tanstack/react-query';

import type { ListResult, QueryHookOptions } from '@/types/app.types';
import { toListResult } from '@/utils';

import {
  getMemberDetailApi,
  getMemberListApi,
  getMemberOptionsApi,
  type Member,
  type OperationMemberKey,
  type QuerySearchMember,
} from '../';

export const useGetMemberList = (
  params: QuerySearchMember,
  options?: QueryHookOptions<ListResult<Member>>
) => {
  return useQuery({
    queryKey: ['getMemberListApi', params],
    queryFn: async () => {
      const res = await getMemberListApi(params);
      return toListResult(res.data);
    },
    ...options,
  });
};

export const useGetMemberOptions = (key: OperationMemberKey) => {
  return useQuery({
    queryKey: ['getMemberOptionsApi', key],
    queryFn: async () => {
      const res = await getMemberOptionsApi(key);
      return res.data.data.list;
    },
  });
};

export const useGetMemberDetail = (memberId: string) => {
  return useQuery({
    queryKey: ['getMemberDetailApi', memberId],
    queryFn: async () => {
      const res = await getMemberDetailApi(memberId);
      return res.data.data;
    },
  });
};
