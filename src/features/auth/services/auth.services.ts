import { useMutation, useQuery } from '@tanstack/react-query';

import type { QueryHookOptions } from '@/types/app.types';

import {
  getByUserApi,
  postAuthLoginApi,
  postAuthLogoutApi,
  postAuthRegisterApi,
} from '../api/auth.api';
import type {
  AuthLoginValues,
  AuthRegisterValues,
} from '../schemas/auth.schemas';
import { useAuthStore } from '../stores/auth.store';

export const usePostAuthLogin = () => {
  const { setAuth } = useAuthStore();

  return useMutation({
    mutationKey: ['postAuthLoginApi'],
    mutationFn: async (payload: AuthLoginValues) => {
      const res = await postAuthLoginApi(payload);
      return res.data;
    },
    onSuccess: data => setAuth(data),
  });
};

export const usePostAuthRegister = () => {
  return useMutation({
    mutationKey: ['postAuthRegisterApi'],
    mutationFn: async (payload: AuthRegisterValues & { role: string }) => {
      const res = await postAuthRegisterApi(payload);
      return res.data;
    },
  });
};

export const usePostAuthLogout = () => {
  return useMutation({
    mutationKey: ['postAuthLogoutApi'],
    mutationFn: async () => {
      const refreshToken = useAuthStore.getState().refreshToken;
      if (!refreshToken) return;
      await postAuthLogoutApi({ refreshToken });
    },
  });
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const useGetByUser = (options?: QueryHookOptions<any>) => {
  return useQuery({
    queryKey: ['getByUserApi'],
    queryFn: async () => {
      const res = await getByUserApi();
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const rawData = (res.data as any)?.data ?? res.data;
      if (rawData) {
        useAuthStore.setState(prev => ({
          role: rawData.role ?? prev.role,
          permissions: Array.isArray(rawData.permissionCodes)
            ? rawData.permissionCodes
            : prev.permissions,
          user: { ...prev.user, ...rawData },
        }));
      }
      return rawData;
    },
    ...options,
  });
};
