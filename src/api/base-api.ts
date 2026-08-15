import axios, {
  type AxiosError,
  type AxiosResponse,
  type InternalAxiosRequestConfig,
} from 'axios';

import { STATUS_CODE } from '@/constants/app.constants';
import { useAuthStore } from '@/features/auth/stores/auth.store';
import type { ApiErrorResponse } from '@/types/app.types';
import { toCamel, toSnakeCase } from '@/utils';

export const instanceApi = axios.create({
  baseURL: import.meta.env.VITE_BASE_API ?? '__VITE_BASE_API__',
  headers: {
    'Content-Type': 'application/json',
  },
});

const requestInterceptor = (
  req: InternalAxiosRequestConfig & {
    custom?: { isFormData?: boolean };
  }
) => {
  const token = useAuthStore.getState().accessToken;
  const headers = {
    ...req.headers,
    Authorization: token ? `Bearer ${token}` : req.headers?.Authorization,
    'Content-Type': req?.custom?.isFormData
      ? 'multipart/form-data'
      : 'application/json',
  } as InternalAxiosRequestConfig['headers'];

  return {
    ...req,
    headers,
    params: toSnakeCase(req.params, true),
    data: toSnakeCase(req.data, true),
  };
};

const responseInterceptor = (res: AxiosResponse) => {
  res.data = toCamel(res.data);
  return res;
};

const errorInterceptor = (error: AxiosError<ApiErrorResponse>) => {
  if (error && error.response) {
    const { status, data } = error.response;

    if (status === STATUS_CODE.UNAUTHORIZED) {
      useAuthStore.getState().logout();
    }

    return Promise.reject({
      ...data,
      status,
    });
  }
  return Promise.reject(error);
};

instanceApi.interceptors.request.use(requestInterceptor);
instanceApi.interceptors.response.use(responseInterceptor, errorInterceptor);
