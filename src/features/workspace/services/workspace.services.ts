import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import type { QueryHookOptions } from '@/types/app.types';

import {
  deleteBoardApi,
  getBoardsApi,
  getWorkspacePreferencesApi,
  postBoardApi,
  postQuickNotifyApi,
  updateBoardApi,
  updateWorkspacePreferencesApi,
} from '../api/workspace.api';
import { useWorkspaceStore } from '../stores/workspace.store';
import type {
  Board,
  CreateBoardRequest,
  GetBoardsParams,
  SendQuickNotifyRequest,
  SendQuickNotifyResponse,
  UpdateBoardRequest,
  UpdateWorkspacePreferencesRequest,
  WorkspacePreferences,
} from '../types/workspace.types';

const unwrapData = <T>(payload: unknown): T | null => {
  if (!payload || typeof payload !== 'object') return null;
  const record = payload as Record<string, unknown>;
  if ('data' in record && record.data !== undefined) {
    return record.data as T;
  }
  return payload as T;
};

const normalizeBoard = (raw: Board): Board => ({
  ...raw,
  id: String(raw.id),
});

export const useGetWorkspacePreferences = (
  options?: QueryHookOptions<WorkspacePreferences>
) => {
  return useQuery<WorkspacePreferences>({
    queryKey: ['getWorkspacePreferencesApi'],
    queryFn: async () => {
      const res = await getWorkspacePreferencesApi();
      const data = unwrapData<WorkspacePreferences>(res.data);
      if (!data?.mode) {
        throw new Error('Không nhận được cấu hình không gian làm việc hợp lệ.');
      }
      const normalized: WorkspacePreferences = {
        mode: data.mode,
        purpose: data.purpose ?? null,
        hasCompletedOnboarding: Boolean(data.hasCompletedOnboarding),
        activeBoardId:
          data.activeBoardId !== null && data.activeBoardId !== undefined
            ? String(data.activeBoardId)
            : null,
      };
      useWorkspaceStore.getState().setPreferences(normalized);
      return normalized;
    },
    ...options,
  });
};

export const useUpdateWorkspacePreferences = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ['updateWorkspacePreferencesApi'],
    mutationFn: async (
      payload: UpdateWorkspacePreferencesRequest
    ): Promise<WorkspacePreferences> => {
      const res = await updateWorkspacePreferencesApi(payload);
      const data = unwrapData<WorkspacePreferences>(res.data);
      if (!data?.mode) {
        throw new Error('Phản hồi cập nhật cấu hình không hợp lệ.');
      }
      const normalized: WorkspacePreferences = {
        mode: data.mode,
        purpose: data.purpose ?? null,
        hasCompletedOnboarding: Boolean(data.hasCompletedOnboarding),
        activeBoardId:
          data.activeBoardId !== null && data.activeBoardId !== undefined
            ? String(data.activeBoardId)
            : null,
      };
      useWorkspaceStore.getState().setPreferences(normalized);
      return normalized;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['getWorkspacePreferencesApi'],
      });
    },
  });
};

export const useGetBoards = (
  params?: GetBoardsParams,
  options?: QueryHookOptions<Board[]>
) => {
  return useQuery<Board[]>({
    queryKey: ['getBoardsApi', params],
    queryFn: async () => {
      const res = await getBoardsApi(params);
      const raw = unwrapData<Board[] | { list?: Board[] }>(res.data);
      const list = Array.isArray(raw)
        ? raw
        : Array.isArray(raw?.list)
          ? raw.list
          : [];
      const normalized = list.map(normalizeBoard);
      if (!params?.search) {
        useWorkspaceStore.getState().setBoards(normalized);
      }
      return normalized;
    },
    ...options,
  });
};

export const usePostBoard = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ['postBoardApi'],
    mutationFn: async (payload: CreateBoardRequest): Promise<Board> => {
      const res = await postBoardApi(payload);
      const data = unwrapData<Board>(res.data);
      if (!data?.id) {
        throw new Error('Phản hồi tạo không gian Board không hợp lệ.');
      }
      const normalized = normalizeBoard(data);
      useWorkspaceStore.getState().addBoardLocal(normalized);
      return normalized;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['getBoardsApi'] });
    },
  });
};

export const useUpdateBoard = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ['updateBoardApi'],
    mutationFn: async (payload: UpdateBoardRequest): Promise<Board> => {
      const res = await updateBoardApi(payload);
      const data = unwrapData<Board>(res.data);
      if (!data?.id) {
        throw new Error('Phản hồi cập nhật Board không hợp lệ.');
      }
      const normalized = normalizeBoard(data);
      useWorkspaceStore.getState().updateBoardLocal(normalized);
      return normalized;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['getBoardsApi'] });
    },
  });
};

export const useDeleteBoard = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ['deleteBoardApi'],
    mutationFn: async (id: string) => {
      await deleteBoardApi(id);
      useWorkspaceStore.getState().removeBoardLocal(id);
      return { id };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['getBoardsApi'] });
    },
  });
};

export const useSendQuickNotify = () => {
  return useMutation({
    mutationKey: ['postQuickNotifyApi'],
    mutationFn: async (
      payload: SendQuickNotifyRequest
    ): Promise<SendQuickNotifyResponse> => {
      const res = await postQuickNotifyApi(payload);
      const data = unwrapData<SendQuickNotifyResponse>(res.data);
      if (!data?.notificationId) {
        throw new Error('Phản hồi gửi thông báo nhanh không hợp lệ.');
      }
      return data;
    },
  });
};
