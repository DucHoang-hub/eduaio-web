import { useMutation, useQuery } from '@tanstack/react-query';

import type { ListResult, QueryHookOptions } from '@/types/app.types';
import { toListResult } from '@/utils';

import {
  getClassYearsApi,
  getStudentListApi,
  postClassApi,
} from '../api/teacher.api';
import type {
  CreateClassRequest,
  QuerySearchStudent,
  Student,
} from '../types/teacher.types';

export const useGetStudentList = (
  params: QuerySearchStudent,
  options?: QueryHookOptions<ListResult<Student>>
) => {
  return useQuery({
    queryKey: ['getStudentListApi', params],
    queryFn: async () => {
      const res = await getStudentListApi(params);
      return toListResult(res.data);
    },
    ...options,
  });
};

export const useGetClassYears = () => {
  return useQuery({
    queryKey: ['getClassYearsApi'],
    queryFn: async () => {
      const res = await getClassYearsApi();
      return res.data.map(item => ({
        label: item.name,
        value: item.name,
      }));
    },
  });
};

export const usePostClass = () => {
  return useMutation({
    mutationKey: ['postClassApi'],
    mutationFn: async (payload: CreateClassRequest) => {
      await postClassApi(payload);
    },
  });
};
