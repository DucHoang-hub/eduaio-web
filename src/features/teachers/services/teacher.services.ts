import { useQuery } from '@tanstack/react-query';

import type { ListResult, QueryHookOptions } from '@/types/app.types';
import { toListResult } from '@/utils';

import { getStudentListApi } from '../api/teacher.api';
import type { QuerySearchStudent, Student } from '../types/teacher.types';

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
