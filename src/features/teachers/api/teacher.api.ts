import type { AxiosResponse } from 'axios';

import { instanceApi } from '@/api/base-api';
import type { ApiResponse } from '@/types/app.types';

import { TeacherEndpoints } from '../constants/teacher.endpoints';
import type {
  AcademicYearListResponse,
  CreateClassRequest,
  QuerySearchStudent,
  StudentListResponse,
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
