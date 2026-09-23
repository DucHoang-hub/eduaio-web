import type { AxiosResponse } from 'axios';

import { instanceApi } from '@/api/base-api';

import { TeacherEndpoints } from '../constants/teacher.endpoints';
import type {
  QuerySearchStudent,
  StudentListResponse,
} from '../types/teacher.types';

export const getStudentListApi = (
  params: QuerySearchStudent
): Promise<AxiosResponse<StudentListResponse>> => {
  return instanceApi.get(TeacherEndpoints.GET_LIST, { params });
};
