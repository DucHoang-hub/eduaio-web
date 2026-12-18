import type MockAdapter from 'axios-mock-adapter';

import {
  DEFAULT_WORKSPACE_BOARDS,
  WORKSPACE_MODE,
} from '@/features/workspace/constants/workspace.constants';
import { WorkspaceEndpoints } from '@/features/workspace/constants/workspace.endpoints';
import type {
  Board,
  WorkspacePreferences,
} from '@/features/workspace/types/workspace.types';

let mockPreferences: WorkspacePreferences = {
  mode: WORKSPACE_MODE.EDU,
  purpose: null,
  hasCompletedOnboarding: false,
  activeBoardId: DEFAULT_WORKSPACE_BOARDS[0]?.id ?? null,
};

let mockBoards: Board[] = [...DEFAULT_WORKSPACE_BOARDS];

export const registerWorkspaceMock = (mock: MockAdapter) => {
  mock.onGet(WorkspaceEndpoints.GET_PREFERENCES).reply(() => {
    return [
      200,
      {
        code: 'SUCCESS',
        message: 'OK',
        data: mockPreferences,
      },
    ];
  });

  mock.onPut(WorkspaceEndpoints.UPDATE_PREFERENCES).reply(config => {
    const body = config.data ? JSON.parse(config.data) : {};
    mockPreferences = {
      mode: body.mode ?? mockPreferences.mode,
      purpose:
        body.purpose !== undefined ? body.purpose : mockPreferences.purpose,
      hasCompletedOnboarding:
        body.has_completed_onboarding ??
        body.hasCompletedOnboarding ??
        mockPreferences.hasCompletedOnboarding,
      activeBoardId:
        body.active_board_id !== undefined
          ? body.active_board_id
          : body.activeBoardId !== undefined
            ? body.activeBoardId
            : mockPreferences.activeBoardId,
    };

    return [
      200,
      {
        code: 'SUCCESS',
        message: 'OK',
        data: mockPreferences,
      },
    ];
  });

  mock.onGet(WorkspaceEndpoints.GET_BOARDS).reply(config => {
    const search = String(config.params?.search ?? '').toLowerCase();

    const filtered = !search
      ? mockBoards
      : mockBoards.filter(board =>
          board.boardName.toLowerCase().includes(search)
        );

    return [
      200,
      {
        code: 'SUCCESS',
        message: 'OK',
        data: filtered,
      },
    ];
  });

  mock.onPost(WorkspaceEndpoints.POST_BOARD).reply(config => {
    const body = config.data ? JSON.parse(config.data) : {};
    const newBoard: Board = {
      id: `board-${Date.now()}`,
      boardName: body.board_name ?? body.boardName ?? 'Không gian mới',
      ownerId: 2,
      description: body.description,
      createdAt: new Date().toISOString(),
    };
    mockBoards = [newBoard, ...mockBoards];

    return [
      200,
      {
        code: 'SUCCESS',
        message: 'OK',
        data: newBoard,
      },
    ];
  });

  mock
    .onDelete(new RegExp(`^${WorkspaceEndpoints.DELETE_BOARD}/[^/]+$`))
    .reply(config => {
      const id = config.url?.split('/').pop();
      mockBoards = mockBoards.filter(board => board.id !== id);
      return [
        200,
        {
          code: 'SUCCESS',
          message: 'OK',
          data: { id },
        },
      ];
    });

  mock.onPost(WorkspaceEndpoints.POST_QUICK_NOTIFY).reply(() => {
    return [
      200,
      {
        code: 'SUCCESS',
        message: 'OK',
        data: {
          notificationId: `notify-${Date.now()}`,
          sentCount: 24,
          sentAt: new Date().toISOString(),
        },
      },
    ];
  });
};
