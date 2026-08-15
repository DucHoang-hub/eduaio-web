import { useMutation, useQuery } from '@tanstack/react-query';

import type { QueryHookOptions } from '@/types/app.types';

import {
  type AuthLoginValues,
  getByUserApi,
  postAuthLoginApi,
  postAuthLogoutApi,
  useAuthStore,
  type UserProfile,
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

export const useGetByUser = (options?: QueryHookOptions<UserProfile>) => {
  return useQuery({
    queryKey: ['getByUserApi'],
    queryFn: async () => {
      const res = await getByUserApi();
      return res.data.data;
    },
    ...options,
  });
};
