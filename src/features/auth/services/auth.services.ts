import { useMutation, useQuery } from '@tanstack/react-query';

import type { QueryHookOptions } from '@/types/app.types';

import {
  type AuthLoginValues,
  getByUserApi,
  postAuthLoginApi,
  postAuthLogoutApi,
  useAuthStore,
} from '../';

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

export const usePostAuthLogout = () => {
  return useMutation({
    mutationKey: ['postAuthLogoutApi'],
    mutationFn: async () => {
      await postAuthLogoutApi();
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
          user: { ...prev.user, ...rawData },
        }));
      }
      return rawData;
    },
    ...options,
  });
};
