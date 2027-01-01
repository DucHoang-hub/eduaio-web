import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { useAuthStore } from '@/features/auth';
import type { ListResult, QueryHookOptions } from '@/types/app.types';
import { toListResult } from '@/utils';

import {
  deleteClassApi,
  deleteScheduleApi,
  getClassDetailApi,
  getClassesApi,
  getClassSchedulesApi,
  getClassStudentsApi,
  getClassYearsApi,
  getStudentListApi,
  importClassStudentsApi,
  postClassApi,
  postClassStudentApi,
  postScheduleApi,
  putScheduleApi,
  updateClassApi,
  updateClassStudentApi,
} from '../api/teacher.api';
import type { TeacherClassItem } from '../stores/teacherClass.store';
import type {
  CreateClassRequest,
  CreateClassStudentRequest,
  CreateScheduleRequest,
  DeleteScheduleParams,
  ImportClassStudentsRequest,
  QueryClassDetail,
  QueryClassStudents,
  QueryScheduleParams,
  QuerySearchStudent,
  ScheduleItemDto,
  Student,
  UpdateClassRequest,
  UpdateClassStudentRequest,
  UpdateScheduleRequest,
} from '../types/teacher.types';

const getUserCacheId = (
  user: { id?: number | string; userId?: number | string } | null
) => user?.id ?? user?.userId ?? null;

export const useGetStudentList = (
  params: QuerySearchStudent,
  options?: QueryHookOptions<ListResult<Student>>
) => {
  const user = useAuthStore(state => state.user);
  const userId = getUserCacheId(user);

  return useQuery({
    queryKey: ['getStudentListApi', userId, params],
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

export const mapClassResponseToTeacherClassItem = (
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  raw: any
): TeacherClassItem => {
  return {
    ...raw,
    id: String(raw.id),
    className: raw.className || raw.class_name || '',
    classCode: raw.classCode || raw.class_code || '',
    classType: raw.classType || raw.class_type || 'SCHOOL',
    semester: raw.semester || '',
    academicYear: raw.academicYear || raw.academic_year || '',
    gradeLevel: raw.gradeLevel || raw.grade_level || '',
    schoolLevel: raw.schoolLevel || raw.school_level,
    room: raw.room,
    organizationType:
      raw.organizationType || raw.organization_type || 'OFFLINE',
    teachingLocation: raw.teachingLocation || raw.teaching_location,
    teachingLocationType:
      raw.teachingLocationType || raw.teaching_location_type,
    locationAddress:
      raw.locationAddress || raw.location_address || raw.teaching_location,
    description: raw.description,
    teacherName: raw.teacherName || raw.teacher_name,
    targetStudents: raw.targetStudents ?? raw.target_students ?? 45,
    currentStudents: raw.currentStudents ?? raw.current_students ?? 0,
    enableAiTutor: Boolean(raw.enableAiTutor ?? raw.enable_ai_tutor),
    aiFeatures: raw.aiFeatures || raw.ai_features || [],
    scheduleTime: raw.scheduleTime || raw.schedule_time || undefined,
    bgGradient:
      raw.bgGradient || raw.bg_gradient || 'from-blue-900 to-blue-700',
    createdAt: raw.createdAt || raw.created_at,
  };
};

export const usePostClass = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ['postClassApi'],
    mutationFn: async (payload: CreateClassRequest) => {
      const res = await postClassApi(payload);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['getClassesApi'] });
    },
  });
};

// 1. Nhóm Lớp học
export const useGetClasses = (
  options?: QueryHookOptions<TeacherClassItem[]>
) => {
  const user = useAuthStore(state => state.user);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const userId = user?.id || (user as any)?.userId;

  return useQuery<TeacherClassItem[]>({
    queryKey: ['getClassesApi', userId],
    queryFn: async () => {
      try {
        const res = await getClassesApi();
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const rawData = (res?.data as any)?.data ?? res?.data;
        const list = Array.isArray(rawData)
          ? rawData
          : Array.isArray(rawData?.list)
            ? rawData.list
            : [];
        return list.map(mapClassResponseToTeacherClassItem);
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
      return mapClassResponseToTeacherClassItem(res.data);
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

export const useDeleteClass = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ['deleteClassApi'],
    mutationFn: async (id: string | number) => {
      const res = await deleteClassApi(id);
      return res.data;
    },
    onSuccess: () => {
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
  const user = useAuthStore(state => state.user);
  const userId = getUserCacheId(user);

  return useQuery({
    queryKey: ['getClassStudentsApi', userId, params],
    queryFn: async () => {
      const res = await getClassStudentsApi(params);
      return toListResult(res.data);
    },
    ...options,
  });
};

export const usePostClassStudent = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ['postClassStudentApi'],
    mutationFn: async (payload: CreateClassStudentRequest) => {
      const res = await postClassStudentApi(payload);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['getClassStudentsApi'] });
      queryClient.invalidateQueries({ queryKey: ['getStudentListApi'] });
      queryClient.invalidateQueries({ queryKey: ['getClassesApi'] });
      queryClient.invalidateQueries({ queryKey: ['getClassDetailApi'] });
    },
  });
};

export const useUpdateClassStudent = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ['updateClassStudentApi'],
    mutationFn: async (payload: UpdateClassStudentRequest) => {
      const res = await updateClassStudentApi(payload);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['getClassStudentsApi'] });
      queryClient.invalidateQueries({ queryKey: ['getStudentListApi'] });
      queryClient.invalidateQueries({
        queryKey: ['getDailyFeedbackCalendarApi'],
      });
      queryClient.invalidateQueries({ queryKey: ['getMonthlyReportsApi'] });
    },
  });
};

export const useImportClassStudents = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ['importClassStudentsApi'],
    mutationFn: async (payload: ImportClassStudentsRequest) => {
      const res = await importClassStudentsApi(payload.classId, payload.file);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['getClassStudentsApi'] });
      queryClient.invalidateQueries({ queryKey: ['getStudentListApi'] });
      queryClient.invalidateQueries({ queryKey: ['getClassesApi'] });
      queryClient.invalidateQueries({ queryKey: ['getClassDetailApi'] });
    },
  });
};
