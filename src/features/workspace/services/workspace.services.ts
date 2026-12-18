import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { useAuthStore } from '@/features/auth/stores/auth.store';
import type { QueryHookOptions } from '@/types/app.types';

import {
  deleteBoardApi,
  getBoardsApi,
  getWorkspacePreferencesApi,
  postBoardApi,
  postQuickNotifyApi,
  updateWorkspacePreferencesApi,
} from '../api/workspace.api';
import { useWorkspaceStore } from '../stores/workspace.store';
import type {
  Board,
  CreateBoardRequest,
  GetBoardsParams,
  SendQuickNotifyRequest,
  SendQuickNotifyResponse,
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

// TODO: Connect BE
export const useGetWorkspacePreferences = (
  options?: QueryHookOptions<WorkspacePreferences>
) => {
  return useQuery<WorkspacePreferences>({
    queryKey: ['getWorkspacePreferencesApi'],
    queryFn: async () => {
      try {
        const res = await getWorkspacePreferencesApi();
        const data = unwrapData<WorkspacePreferences>(res.data);
        if (data?.mode) {
          return data;
        }
      } catch {
        // Fallback to persisted local preferences until BE endpoint is connected
      }
      const state = useWorkspaceStore.getState();
      return {
        mode: state.mode,
        purpose: state.purpose,
        hasCompletedOnboarding: state.hasCompletedOnboarding,
        activeBoardId: state.activeBoardId,
      };
    },
    ...options,
  });
};

// TODO: Connect BE
export const useUpdateWorkspacePreferences = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ['updateWorkspacePreferencesApi'],
    mutationFn: async (
      payload: UpdateWorkspacePreferencesRequest
    ): Promise<WorkspacePreferences> => {
      try {
        const res = await updateWorkspacePreferencesApi(payload);
        const data = unwrapData<WorkspacePreferences>(res.data);
        if (data?.mode) {
          return data;
        }
      } catch {
        // Keep local store update responsive when BE endpoint is not yet live
      }
      const state = useWorkspaceStore.getState();
      return {
        mode: payload.mode ?? state.mode,
        purpose: payload.purpose ?? state.purpose,
        hasCompletedOnboarding:
          payload.hasCompletedOnboarding ?? state.hasCompletedOnboarding,
        activeBoardId: payload.activeBoardId ?? state.activeBoardId,
      };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['getWorkspacePreferencesApi'],
      });
    },
  });
};

// TODO: Connect BE
export const useGetBoards = (
  params?: GetBoardsParams,
  options?: QueryHookOptions<Board[]>
) => {
  return useQuery<Board[]>({
    queryKey: ['getBoardsApi', params],
    queryFn: async () => {
      try {
        const res = await getBoardsApi(params);
        const raw = unwrapData<Board[] | { list?: Board[] }>(res.data);
        const list = Array.isArray(raw)
          ? raw
          : Array.isArray(raw?.list)
            ? raw.list
            : [];
        if (list.length > 0) {
          if (!params?.search) {
            useWorkspaceStore.getState().setBoards(list);
          }
          return list;
        }
      } catch {
        // Fallback to local persisted boards until BE endpoint is connected
      }

      const localBoards = useWorkspaceStore.getState().boards;
      if (!params?.search) {
        return localBoards;
      }
      const keyword = params.search.trim().toLowerCase();
      return localBoards.filter(board =>
        board.boardName.toLowerCase().includes(keyword)
      );
    },
    ...options,
  });
};

// TODO: Connect BE
export const usePostBoard = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ['postBoardApi'],
    mutationFn: async (payload: CreateBoardRequest): Promise<Board> => {
      try {
        const res = await postBoardApi(payload);
        const data = unwrapData<Board>(res.data);
        if (data?.id) {
          useWorkspaceStore.getState().addBoardLocal(data);
          return data;
        }
      } catch {
        // Fallback to local board creation until BE endpoint is connected
      }

      const userId = useAuthStore.getState().user?.id ?? 'local-user';
      const localBoard: Board = {
        id: `board-${Date.now()}`,
        boardName: payload.boardName,
        ownerId: userId,
        description: payload.description,
        createdAt: new Date().toISOString(),
      };
      useWorkspaceStore.getState().addBoardLocal(localBoard);
      return localBoard;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['getBoardsApi'] });
    },
  });
};

// TODO: Connect BE
export const useDeleteBoard = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ['deleteBoardApi'],
    mutationFn: async (id: string) => {
      try {
        await deleteBoardApi(id);
      } catch {
        // Fallback to local deletion until BE endpoint is connected
      }
      useWorkspaceStore.getState().removeBoardLocal(id);
      return { id };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['getBoardsApi'] });
    },
  });
};

// TODO: Connect BE
export const useSendQuickNotify = () => {
  return useMutation({
    mutationKey: ['postQuickNotifyApi'],
    mutationFn: async (
      payload: SendQuickNotifyRequest
    ): Promise<SendQuickNotifyResponse> => {
      try {
        const res = await postQuickNotifyApi(payload);
        const data = unwrapData<SendQuickNotifyResponse>(res.data);
        if (data?.notificationId) {
          return data;
        }
      } catch {
        // Stub fallback until BE notification endpoint is implemented
      }

      return {
        notificationId: `notify-${Date.now()}`,
        sentCount: 1,
        sentAt: new Date().toISOString(),
      };
    },
  });
};
