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
  const logout = useAuthStore(state => state.logout);

  return useMutation({
    mutationKey: ['postAuthLogoutApi'],
    mutationFn: async () => {
      try {
        await postAuthLogoutApi();
      } finally {
        logout();
      }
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
        useAuthStore
          .getState()
          .setUser(
            rawData,
            Array.isArray(rawData.permissionCodes)
              ? rawData.permissionCodes
              : undefined
          );
      }
      return rawData;
    },
    ...options,
  });
};
