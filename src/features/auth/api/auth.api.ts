import type { AxiosResponse } from 'axios';

import { instanceApi } from '@/api/base-api';

import { AuthEndpoints } from '../constants/auth.endpoints';
import type {
  AuthLoginValues,
  AuthRegisterValues,
} from '../schemas/auth.schemas';
import type {
  AuthLoginResponse,
  AuthLogoutRequest,
  AuthRegisterResponse,
  ByUserResponse,
} from '../types/auth.types';

export const postAuthLoginApi = (
  payload: AuthLoginValues
): Promise<AxiosResponse<AuthLoginResponse>> => {
  return instanceApi.post(AuthEndpoints.POST_LOGIN, payload);
};

export const postAuthLogoutApi = (
  payload: AuthLogoutRequest
): Promise<AxiosResponse> => {
  return instanceApi.post(AuthEndpoints.POST_LOGOUT, payload);
};

export const getByUserApi = (): Promise<AxiosResponse<ByUserResponse>> => {
  return instanceApi.get(AuthEndpoints.GET_BY_USER);
};

export const postAuthRegisterApi = (
  payload: AuthRegisterValues & { role: string }
): Promise<AxiosResponse<AuthRegisterResponse>> => {
  return instanceApi.post(AuthEndpoints.POST_REGISTER, payload);
};
