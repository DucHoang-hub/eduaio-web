import type { AxiosResponse } from 'axios';

import { instanceApi } from '@/api/base-api';
import type { ApiResponse } from '@/types/app.types';

import { TeacherEndpoints } from '../constants/teacher.endpoints';
import type { TeacherClassItem } from '../stores/teacherClass.store';
import type {
  AcademicYearListResponse,
  CreateClassRequest,
  CreateClassStudentRequest,
  CreateScheduleRequest,
  DeleteScheduleParams,
  ImportClassStudentsResponse,
  QueryClassDetail,
  QueryClassStudents,
  QueryScheduleParams,
  QuerySearchStudent,
  ScheduleItemDto,
  Student,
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
  params?: QueryClassDetail | string | number
): Promise<AxiosResponse<TeacherClassItem>> => {
  if (typeof params === 'string' || typeof params === 'number') {
    return instanceApi.get(`${TeacherEndpoints.GET_CLASSES}/${params}`);
  }
  if (params?.id) {
    return instanceApi.get(`${TeacherEndpoints.GET_CLASSES}/${params.id}`);
  }
  return instanceApi.get(TeacherEndpoints.GET_CLASS_DETAIL, { params });
};

export const updateClassApi = (
  payload: UpdateClassRequest
): Promise<AxiosResponse<TeacherClassItem>> => {
  const { id, ...data } = payload;
  if (id) {
    return instanceApi.put(`${TeacherEndpoints.GET_CLASSES}/${id}`, data);
  }
  return instanceApi.put(TeacherEndpoints.UPDATE_CLASS, payload);
};

export const deleteClassApi = (
  id: string | number
): Promise<AxiosResponse<ApiResponse<unknown>>> => {
  return instanceApi.delete(`${TeacherEndpoints.DELETE_CLASS}/${id}`);
};

// 2. Nhóm Lịch học
export const getClassSchedulesApi = (
  params?: QueryScheduleParams
): Promise<AxiosResponse<ScheduleItemDto[]>> => {
  if (params?.classId) {
    return instanceApi.get(
      `${TeacherEndpoints.GET_CLASSES}/${params.classId}/schedules`,
      { params }
    );
  }
  return instanceApi.get(TeacherEndpoints.GET_SCHEDULES, { params });
};

export const postScheduleApi = (
  payload: CreateScheduleRequest
): Promise<AxiosResponse<ScheduleItemDto>> => {
  if (payload?.classId) {
    return instanceApi.post(
      `${TeacherEndpoints.GET_CLASSES}/${payload.classId}/schedules`,
      payload
    );
  }
  return instanceApi.post(TeacherEndpoints.POST_SCHEDULE, payload);
};

export const putScheduleApi = (
  payload: UpdateScheduleRequest
): Promise<AxiosResponse<ScheduleItemDto>> => {
  if (payload?.classId && payload?.id) {
    return instanceApi.put(
      `${TeacherEndpoints.GET_CLASSES}/${payload.classId}/schedules/${payload.id}`,
      payload
    );
  }
  return instanceApi.put(TeacherEndpoints.PUT_SCHEDULE, payload);
};

export const deleteScheduleApi = (
  params?: DeleteScheduleParams
): Promise<AxiosResponse<void>> => {
  if (params?.classId && params?.id) {
    return instanceApi.delete(
      `${TeacherEndpoints.GET_CLASSES}/${params.classId}/schedules/${params.id}`
    );
  }
  return instanceApi.delete(TeacherEndpoints.DELETE_SCHEDULE, { params });
};

// 3. Nhóm Học sinh theo lớp
export const getClassStudentsApi = (
  params?: QueryClassStudents
): Promise<AxiosResponse<StudentListResponse>> => {
  if (params?.classId) {
    return instanceApi.get(
      `${TeacherEndpoints.GET_CLASSES}/${params.classId}/students`,
      { params }
    );
  }
  return instanceApi.get(TeacherEndpoints.GET_CLASS_STUDENTS, { params });
};

export const postClassStudentApi = (
  payload: CreateClassStudentRequest
): Promise<AxiosResponse<ApiResponse<Student>>> => {
  const { classId, ...data } = payload;
  if (classId) {
    return instanceApi.post(
      `${TeacherEndpoints.GET_CLASSES}/${classId}/students`,
      data
    );
  }
  return instanceApi.post(TeacherEndpoints.POST_CLASS_STUDENT, payload);
};

export const importClassStudentsApi = (
  classId: string | number,
  file: File
): Promise<AxiosResponse<ImportClassStudentsResponse>> => {
  const formData = new FormData();
  formData.append('file', file);
  return instanceApi.post(
    `${TeacherEndpoints.GET_CLASSES}/${classId}/students/import`,
    formData
  );
};
