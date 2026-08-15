import type { AxiosResponse } from 'axios';

import { instanceApi } from '@/api/base-api';

import {
  AuthEndpoints,
  type AuthLoginResponse,
  type AuthLoginValues,
  type ByUserResponse,
} from '../';

export const postAuthLoginApi = (
  payload: AuthLoginValues
): Promise<AxiosResponse<AuthLoginResponse>> => {
  return instanceApi.post(AuthEndpoints.POST_LOGIN, payload);
};

export const postAuthLogoutApi = (): Promise<AxiosResponse> => {
  return instanceApi.post(AuthEndpoints.POST_LOGOUT);
};

export const getByUserApi = (): Promise<AxiosResponse<ByUserResponse>> => {
  return instanceApi.get(AuthEndpoints.GET_BY_USER);
};
