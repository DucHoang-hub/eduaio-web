import type { AxiosResponse } from 'axios';

import { type ApiRequestConfig, instanceApi } from '@/api/base-api';

import { AuthEndpoints } from '../constants/auth.endpoints';
import type {
  AuthLoginValues,
  AuthRegisterValues,
} from '../schemas/auth.schemas';
import type {
  AuthLoginResponse,
  AuthLogoutRequest,
  AuthRefreshRequest,
  AuthRefreshResponse,
  AuthRegisterResponse,
  ByUserResponse,
} from '../types/auth.types';

export const postAuthLoginApi = (
  payload: AuthLoginValues
): Promise<AxiosResponse<AuthLoginResponse>> => {
  return instanceApi.post(AuthEndpoints.POST_LOGIN, payload, {
    withCredentials: true,
  });
};

export const postAuthRefreshApi = (
  payload: AuthRefreshRequest = {}
): Promise<AxiosResponse<AuthRefreshResponse>> => {
  const config: ApiRequestConfig = {
    withCredentials: true,
    _skipRetry: true,
    _skipAuthRefresh: true,
  };
  return instanceApi.post(AuthEndpoints.POST_REFRESH, payload, config);
};

export const postAuthLogoutApi = (
  payload: AuthLogoutRequest = {}
): Promise<AxiosResponse> => {
  const config: ApiRequestConfig = {
    withCredentials: true,
    _skipRetry: true,
    _skipAuthRefresh: true,
  };
  return instanceApi.post(AuthEndpoints.POST_LOGOUT, payload, config);
};

export const getByUserApi = (): Promise<AxiosResponse<ByUserResponse>> => {
  return instanceApi.get(AuthEndpoints.GET_BY_USER);
};

export const postAuthRegisterApi = (
  payload: AuthRegisterValues & { role: string }
): Promise<AxiosResponse<AuthRegisterResponse>> => {
  return instanceApi.post(AuthEndpoints.POST_REGISTER, payload, {
    withCredentials: true,
  });
};
