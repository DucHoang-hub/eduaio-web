export const WorkspaceEndpoints = {
  GET_PREFERENCES: '/workspace/preferences',
  UPDATE_PREFERENCES: '/workspace/preferences',

  GET_BOARDS: '/boards',
  POST_BOARD: '/boards',
  UPDATE_BOARD: '/boards',
  DELETE_BOARD: '/boards',

  POST_QUICK_NOTIFY: '/workspace/notifications/quick-send',
} as const;
