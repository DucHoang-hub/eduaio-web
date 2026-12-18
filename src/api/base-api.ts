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
  const isFormData =
    req.data instanceof FormData || Boolean(req?.custom?.isFormData);
  const headers = {
    ...req.headers,
    Authorization: token ? `Bearer ${token}` : req.headers?.Authorization,
    'Content-Type': isFormData ? undefined : 'application/json',
  } as InternalAxiosRequestConfig['headers'];

  return {
    ...req,
    headers,
    params: toSnakeCase(req.params, true),
    data: isFormData ? req.data : toSnakeCase(req.data, true),
  };
};

const responseInterceptor = (res: AxiosResponse) => {
  res.data = toCamel(res.data);
  return res;
};

const extractErrorMessage = (data: unknown): string | undefined => {
  if (!data || typeof data !== 'object') return undefined;

  const record = data as Record<string, unknown>;
  if (typeof record.message === 'string' && record.message.trim()) {
    return record.message;
  }

  if (typeof record.detail === 'string' && record.detail.trim()) {
    return record.detail;
  }

  if (Array.isArray(record.detail) && record.detail.length > 0) {
    const firstItem = record.detail[0] as Record<string, unknown> | undefined;
    if (typeof firstItem?.msg === 'string' && firstItem.msg.trim()) {
      return firstItem.msg.replace(/^Value error,\s*/i, '');
    }
  }

  return undefined;
};

const errorInterceptor = (error: AxiosError<ApiErrorResponse>) => {
  if (error && error.response) {
    const { status, data } = error.response;

    if (status === STATUS_CODE.UNAUTHORIZED) {
      useAuthStore.getState().logout();
    }

    const message = extractErrorMessage(data);
    const payload = data && typeof data === 'object' ? { ...data } : {};

    return Promise.reject({
      ...payload,
      ...(message ? { message } : {}),
      status,
    });
  }
  return Promise.reject(error);
};

instanceApi.interceptors.request.use(requestInterceptor);
instanceApi.interceptors.response.use(responseInterceptor, errorInterceptor);
