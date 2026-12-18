export type WorkspaceMode = 'CLEAN' | 'EDU';

export type WorkspacePurpose = 'TEACHER' | 'STUDENT' | 'PARENT' | 'GENERAL';

export type QuickNotifyRecipientType = 'PARENTS' | 'STUDENTS' | 'ALL';

export type QuickNotifyChannel = 'EMAIL' | 'SMS' | 'ZALO';

export type Board = {
  id: string;
  boardName: string;
  ownerId: number | string;
  description?: string;
  createdAt?: string;
  updatedAt?: string;
};

export type WorkspacePreferences = {
  mode: WorkspaceMode;
  purpose: WorkspacePurpose | null;
  hasCompletedOnboarding: boolean;
  activeBoardId: string | null;
};

export type WorkspaceRoleTemplate = {
  purpose: WorkspacePurpose;
  title: string;
  subtitle: string;
  badgeText: string;
  badgeColor: string;
  defaultMode: WorkspaceMode;
  defaultPath: string;
  highlights: string[];
};

export type GetBoardsParams = {
  search?: string;
};

export type CreateBoardFormValues = {
  boardName: string;
  description?: string;
};

export type CreateBoardRequest = {
  boardName: string;
  description?: string;
};

export type UpdateBoardRequest = {
  id: string;
  boardName?: string;
  description?: string;
};

export type UpdateWorkspacePreferencesRequest = {
  mode: WorkspaceMode;
  purpose?: WorkspacePurpose | null;
  activeBoardId?: string | null;
  hasCompletedOnboarding?: boolean;
};

export type QuickNotifyFormValues = {
  classId?: string;
  recipientType: QuickNotifyRecipientType;
  channel: QuickNotifyChannel;
  title: string;
  content: string;
};

export type SendQuickNotifyRequest = QuickNotifyFormValues;

export type SendQuickNotifyResponse = {
  notificationId: string;
  sentCount: number;
  sentAt: string;
};
