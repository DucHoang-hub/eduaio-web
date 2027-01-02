import axios, {
  type AxiosError,
  type AxiosRequestConfig,
  type AxiosResponse,
  type InternalAxiosRequestConfig,
} from 'axios';

import { STATUS_CODE } from '@/constants/app.constants';
import { useAuthStore } from '@/features/auth/stores/auth.store';
import type { ApiErrorResponse } from '@/types/app.types';
import { toCamel, toSnakeCase } from '@/utils';

const BASE_API_URL = import.meta.env.VITE_BASE_API ?? '__VITE_BASE_API__';
const IS_LOCAL_API = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?(\/|$)/i.test(
  BASE_API_URL
);
const COLD_START_RETRY_DELAYS = [3000, 5000, 8000];
const RETRYABLE_STATUSES = new Set([502, 503, 504]);
const AUTH_ENDPOINT_PATHS = [
  '/auth/login',
  '/auth/register',
  '/auth/refresh',
  '/auth/logout',
];
const COLD_START_ERROR_MESSAGE =
  'Máy chủ đang khởi động lại (có thể mất 20–30 giây). Vui lòng thử lại sau giây lát!';
const LOCAL_API_ERROR_MESSAGE = `Không thể kết nối máy chủ Backend local (${BASE_API_URL}). Vui lòng khởi động server backend và thử lại!`;

export type ApiRequestConfig = AxiosRequestConfig & {
  custom?: { isFormData?: boolean };
  _retryCount?: number;
  _skipRetry?: boolean;
  _skipAuthRefresh?: boolean;
  _authRetried?: boolean;
};

type RetryableAxiosConfig = InternalAxiosRequestConfig & {
  custom?: { isFormData?: boolean };
  _retryCount?: number;
  _skipRetry?: boolean;
  _skipAuthRefresh?: boolean;
  _authRetried?: boolean;
};

let hasWarmedUp = false;
let refreshPromise: Promise<string | null> | null = null;

const isAuthEndpoint = (url?: string): boolean => {
  if (!url) return false;
  return AUTH_ENDPOINT_PATHS.some(path => url.includes(path));
};

export const warmUpBackendApi = (): void => {
  if (hasWarmedUp || IS_LOCAL_API) return;
  if (!BASE_API_URL || BASE_API_URL === '__VITE_BASE_API__') return;

  hasWarmedUp = true;
  const targetUrl = `${BASE_API_URL.replace(/\/+$/, '')}/`;
  fetch(targetUrl, {
    method: 'GET',
    mode: 'no-cors',
    cache: 'no-store',
  }).catch(() => undefined);
};

export const refreshAccessToken = async (): Promise<string | null> => {
  if (refreshPromise) return refreshPromise;

  refreshPromise = (async () => {
    try {
      const refreshUrl = `${BASE_API_URL.replace(/\/+$/, '')}/auth/refresh`;
      const res = await axios.post(
        refreshUrl,
        {},
        {
          withCredentials: true,
          timeout: 60000,
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );
      const data = toCamel(res.data) as { accessToken?: string } | null;
      const newToken =
        typeof data?.accessToken === 'string' && data.accessToken.trim()
          ? data.accessToken
          : null;

      if (!newToken) {
        useAuthStore.getState().logout();
        return null;
      }

      useAuthStore.getState().setAccessToken(newToken);
      return newToken;
    } catch {
      useAuthStore.getState().logout();
      return null;
    } finally {
      refreshPromise = null;
    }
  })();

  return refreshPromise;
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
  const isRetry =
    Boolean(req._authRetried) ||
    Boolean(req._retryCount && req._retryCount > 0);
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
    !IS_LOCAL_API &&
    isColdStartError &&
    retryCount < COLD_START_RETRY_DELAYS.length
  ) {
    config._retryCount = retryCount + 1;
    await delay(COLD_START_RETRY_DELAYS[retryCount]);
    return instanceApi(config);
  }

  if (error && error.response) {
    const { status, data } = error.response;

    if (status === STATUS_CODE.UNAUTHORIZED) {
      const shouldSkipRefresh =
        !config ||
        Boolean(config._skipAuthRefresh) ||
        isAuthEndpoint(config.url);

      if (!shouldSkipRefresh && !config._authRetried) {
        config._authRetried = true;
        const newToken = await refreshAccessToken();

        if (newToken) {
          config.headers = {
            ...config.headers,
            Authorization: `Bearer ${newToken}`,
          } as InternalAxiosRequestConfig['headers'];
          return instanceApi(config);
        }
      } else if (!shouldSkipRefresh) {
        useAuthStore.getState().logout();
      }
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
    message: IS_LOCAL_API ? LOCAL_API_ERROR_MESSAGE : COLD_START_ERROR_MESSAGE,
    status: 0,
  });
};

instanceApi.interceptors.request.use(requestInterceptor);
instanceApi.interceptors.response.use(responseInterceptor, errorInterceptor);
