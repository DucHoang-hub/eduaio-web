import type { AxiosResponse } from 'axios';

import { instanceApi } from '@/api/base-api';
import type { ApiResponse } from '@/types/app.types';

import { TeacherEndpoints } from '../constants/teacher.endpoints';
import type { TeacherClassItem } from '../stores/teacherClass.store';
import type {
  AcademicYearListResponse,
  CreateClassRequest,
  CreateScheduleRequest,
  DeleteScheduleParams,
  QueryClassDetail,
  QueryClassStudents,
  QueryScheduleParams,
  QuerySearchStudent,
  ScheduleItemDto,
  StudentListResponse,
  UpdateClassRequest,
  UpdateScheduleRequest,
} from '../types/teacher.types';

export const getStudentListApi = (
  params: QuerySearchStudent
): Promise<AxiosResponse<StudentListResponse>> => {
  return instanceApi.get(TeacherEndpoints.GET_LIST, { params });
};

export const getClassYearsApi = (): Promise<
  AxiosResponse<AcademicYearListResponse>
> => {
  return instanceApi.get(TeacherEndpoints.GET_CLASS_YEARS);
};

export const postClassApi = (
  payload: CreateClassRequest
): Promise<AxiosResponse<ApiResponse<unknown>>> => {
  return instanceApi.post(TeacherEndpoints.POST_CLASS, payload);
};

// 1. Nhóm Lớp học
export const getClassesApi = (): Promise<AxiosResponse<TeacherClassItem[]>> => {
  return instanceApi.get(TeacherEndpoints.GET_CLASSES);
};

export const getClassDetailApi = (
  params?: QueryClassDetail
): Promise<AxiosResponse<TeacherClassItem>> => {
  return instanceApi.get(TeacherEndpoints.GET_CLASS_DETAIL, { params });
};

export const updateClassApi = (
  payload: UpdateClassRequest
): Promise<AxiosResponse<TeacherClassItem>> => {
  return instanceApi.put(TeacherEndpoints.UPDATE_CLASS, payload);
};

// 2. Nhóm Lịch học
export const getClassSchedulesApi = (
  params?: QueryScheduleParams
): Promise<AxiosResponse<ScheduleItemDto[]>> => {
  return instanceApi.get(TeacherEndpoints.GET_SCHEDULES, { params });
};

export const postScheduleApi = (
  payload: CreateScheduleRequest
): Promise<AxiosResponse<ScheduleItemDto>> => {
  return instanceApi.post(TeacherEndpoints.POST_SCHEDULE, payload);
};

export const putScheduleApi = (
  payload: UpdateScheduleRequest
): Promise<AxiosResponse<ScheduleItemDto>> => {
  return instanceApi.put(TeacherEndpoints.PUT_SCHEDULE, payload);
};

export const deleteScheduleApi = (
  params?: DeleteScheduleParams
): Promise<AxiosResponse<void>> => {
  return instanceApi.delete(TeacherEndpoints.DELETE_SCHEDULE, { params });
};

// 3. Nhóm Học sinh theo lớp
export const getClassStudentsApi = (
  params?: QueryClassStudents
): Promise<AxiosResponse<StudentListResponse>> => {
  return instanceApi.get(TeacherEndpoints.GET_CLASS_STUDENTS, { params });
};
