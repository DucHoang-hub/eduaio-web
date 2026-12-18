import type { AxiosResponse } from 'axios';

import { instanceApi } from '@/api/base-api';
import type { ApiResponse } from '@/types/app.types';

import { WorkspaceEndpoints } from '../constants/workspace.endpoints';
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

// TODO: Connect BE
export const getWorkspacePreferencesApi = (): Promise<
  AxiosResponse<ApiResponse<WorkspacePreferences> | WorkspacePreferences>
> => {
  return instanceApi.get(WorkspaceEndpoints.GET_PREFERENCES);
};

// TODO: Connect BE
export const updateWorkspacePreferencesApi = (
  payload: UpdateWorkspacePreferencesRequest
): Promise<
  AxiosResponse<ApiResponse<WorkspacePreferences> | WorkspacePreferences>
> => {
  return instanceApi.put(WorkspaceEndpoints.UPDATE_PREFERENCES, payload);
};

// TODO: Connect BE
export const getBoardsApi = (
  params?: GetBoardsParams
): Promise<AxiosResponse<ApiResponse<Board[]> | Board[]>> => {
  return instanceApi.get(WorkspaceEndpoints.GET_BOARDS, { params });
};

// TODO: Connect BE
export const postBoardApi = (
  payload: CreateBoardRequest
): Promise<AxiosResponse<ApiResponse<Board> | Board>> => {
  return instanceApi.post(WorkspaceEndpoints.POST_BOARD, payload);
};

// TODO: Connect BE
export const updateBoardApi = (
  payload: UpdateBoardRequest
): Promise<AxiosResponse<ApiResponse<Board> | Board>> => {
  const { id, ...data } = payload;
  return instanceApi.put(`${WorkspaceEndpoints.UPDATE_BOARD}/${id}`, data);
};

// TODO: Connect BE
export const deleteBoardApi = (
  id: string
): Promise<AxiosResponse<ApiResponse<unknown>>> => {
  return instanceApi.delete(`${WorkspaceEndpoints.DELETE_BOARD}/${id}`);
};

// TODO: Connect BE
export const postQuickNotifyApi = (
  payload: SendQuickNotifyRequest
): Promise<
  AxiosResponse<ApiResponse<SendQuickNotifyResponse> | SendQuickNotifyResponse>
> => {
  return instanceApi.post(WorkspaceEndpoints.POST_QUICK_NOTIFY, payload);
};
