import axios, {
  type AxiosError,
  type AxiosResponse,
  type InternalAxiosRequestConfig,
} from 'axios';

import { STATUS_CODE } from '@/constants/app.constants';
import { useAuthStore } from '@/features/auth/stores/auth.store';
import type { ApiErrorResponse } from '@/types/app.types';
import { toCamel, toSnakeCase } from '@/utils';

const BASE_API_URL = import.meta.env.VITE_BASE_API ?? '__VITE_BASE_API__';
const COLD_START_RETRY_DELAYS = [3000, 5000, 8000];
const RETRYABLE_STATUSES = new Set([502, 503, 504]);
const COLD_START_ERROR_MESSAGE =
  'Máy chủ đang khởi động lại (có thể mất 20–30 giây). Vui lòng thử lại sau giây lát!';

type RetryableAxiosConfig = InternalAxiosRequestConfig & {
  custom?: { isFormData?: boolean };
  _retryCount?: number;
  _skipRetry?: boolean;
};

let hasWarmedUp = false;

export const warmUpBackendApi = (): void => {
  if (hasWarmedUp) return;
  if (import.meta.env.VITE_ENABLE_MOCKS === 'true') return;
  if (!BASE_API_URL || BASE_API_URL === '__VITE_BASE_API__') return;

  hasWarmedUp = true;
  const targetUrl = `${BASE_API_URL.replace(/\/+$/, '')}/`;
  fetch(targetUrl, {
    method: 'GET',
    mode: 'no-cors',
    cache: 'no-store',
  }).catch(() => undefined);
};

const delay = (ms: number): Promise<void> =>
  new Promise(resolve => setTimeout(resolve, ms));

export const instanceApi = axios.create({
  baseURL: BASE_API_URL,
  timeout: 60000,
  headers: {
    'Content-Type': 'application/json',
  },
});

const requestInterceptor = (req: RetryableAxiosConfig) => {
  const token = useAuthStore.getState().accessToken;
  const isRetry = Boolean(req._retryCount && req._retryCount > 0);
  const isFormData =
    req.data instanceof FormData || Boolean(req?.custom?.isFormData);
  const headers = {
    ...req.headers,
    Authorization: token ? `Bearer ${token}` : req.headers?.Authorization,
    'Content-Type': isFormData ? undefined : 'application/json',
  } as InternalAxiosRequestConfig['headers'];

  if (isRetry) {
    return { ...req, headers };
  }

  return {
    ...req,
    headers,
    params: toSnakeCase(req.params, true),
    data:
      isFormData || typeof req.data === 'string'
        ? req.data
        : toSnakeCase(req.data, true),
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

const errorInterceptor = async (error: AxiosError<ApiErrorResponse>) => {
  const config = error.config as RetryableAxiosConfig | undefined;
  const statusCode = error.response?.status;
  const isColdStartError =
    !error.response ||
    (statusCode !== undefined && RETRYABLE_STATUSES.has(statusCode));
  const retryCount = config?._retryCount ?? 0;

  if (
    config &&
    !config._skipRetry &&
    isColdStartError &&
    retryCount < COLD_START_RETRY_DELAYS.length &&
    import.meta.env.VITE_ENABLE_MOCKS !== 'true'
  ) {
    config._retryCount = retryCount + 1;
    await delay(COLD_START_RETRY_DELAYS[retryCount]);
    return instanceApi(config);
  }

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

  return Promise.reject({
    message: COLD_START_ERROR_MESSAGE,
    status: 0,
  });
};

instanceApi.interceptors.request.use(requestInterceptor);
instanceApi.interceptors.response.use(responseInterceptor, errorInterceptor);
