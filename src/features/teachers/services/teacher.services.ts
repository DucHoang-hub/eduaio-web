import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import type { ListResult, QueryHookOptions } from '@/types/app.types';
import { toListResult } from '@/utils';

import {
  deleteScheduleApi,
  getClassDetailApi,
  getClassesApi,
  getClassSchedulesApi,
  getClassStudentsApi,
  getClassYearsApi,
  getStudentListApi,
  postClassApi,
  postScheduleApi,
  putScheduleApi,
  updateClassApi,
} from '../api/teacher.api';
import type { TeacherClassItem } from '../stores/teacherClass.store';
import type {
  CreateClassRequest,
  CreateScheduleRequest,
  DeleteScheduleParams,
  QueryClassDetail,
  QueryClassStudents,
  QueryScheduleParams,
  QuerySearchStudent,
  ScheduleItemDto,
  Student,
  UpdateClassRequest,
  UpdateScheduleRequest,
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

// 1. Nhóm Lớp học
export const useGetClasses = (
  options?: QueryHookOptions<TeacherClassItem[]>
) => {
  return useQuery<TeacherClassItem[]>({
    queryKey: ['getClassesApi'],
    queryFn: async () => {
      try {
        const res = await getClassesApi();
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const rawData = (res?.data as any)?.data ?? res?.data;
        if (Array.isArray(rawData)) return rawData;
        if (Array.isArray(rawData?.list)) return rawData.list;
        return [];
      } catch {
        return [];
      }
    },
    ...options,
  });
};

export const useGetClassDetail = (
  params?: QueryClassDetail,
  options?: QueryHookOptions<TeacherClassItem>
) => {
  return useQuery<TeacherClassItem>({
    queryKey: ['getClassDetailApi', params],
    queryFn: async () => {
      const res = await getClassDetailApi(params);
      return res.data;
    },
    ...options,
  });
};

export const useUpdateClass = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ['updateClassApi'],
    mutationFn: async (payload: UpdateClassRequest) => {
      const res = await updateClassApi(payload);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['getClassDetailApi'] });
      queryClient.invalidateQueries({ queryKey: ['getClassesApi'] });
    },
  });
};

// 2. Nhóm Lịch học
export const useGetClassSchedules = (
  params?: QueryScheduleParams,
  options?: QueryHookOptions<ScheduleItemDto[]>
) => {
  return useQuery<ScheduleItemDto[]>({
    queryKey: ['getClassSchedulesApi', params],
    queryFn: async () => {
      try {
        const res = await getClassSchedulesApi(params);
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const rawData = (res?.data as any)?.data ?? res?.data;
        if (Array.isArray(rawData)) return rawData;
        if (Array.isArray(rawData?.list)) return rawData.list;
        return [];
      } catch {
        return [];
      }
    },
    ...options,
  });
};

export const usePostSchedule = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ['postScheduleApi'],
    mutationFn: async (payload: CreateScheduleRequest) => {
      const res = await postScheduleApi(payload);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['getClassSchedulesApi'] });
    },
  });
};

export const usePutSchedule = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ['putScheduleApi'],
    mutationFn: async (payload: UpdateScheduleRequest) => {
      const res = await putScheduleApi(payload);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['getClassSchedulesApi'] });
    },
  });
};

export const useDeleteSchedule = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ['deleteScheduleApi'],
    mutationFn: async (params?: DeleteScheduleParams) => {
      const res = await deleteScheduleApi(params);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['getClassSchedulesApi'] });
    },
  });
};

// 3. Nhóm Học sinh theo lớp
export const useGetClassStudents = (
  params?: QueryClassStudents,
  options?: QueryHookOptions<ListResult<Student>>
) => {
  return useQuery({
    queryKey: ['getClassStudentsApi', params],
    queryFn: async () => {
      const res = await getClassStudentsApi(params);
      return toListResult(res.data);
    },
    ...options,
  });
};
