import {
  WORKSPACE_PURPOSE,
  WORKSPACE_ROLE_TEMPLATES,
} from '../constants/workspace.constants';
import type {
  WorkspacePurpose,
  WorkspaceRoleTemplate,
} from '../types/workspace.types';

export const getDefaultPurposeByRole = (
  role: string | null
): WorkspacePurpose => {
  switch (role) {
    case 'TEACHER':
      return WORKSPACE_PURPOSE.TEACHER;
    case 'STUDENT':
      return WORKSPACE_PURPOSE.STUDENT;
    case 'PARENT':
      return WORKSPACE_PURPOSE.PARENT;
    default:
      return WORKSPACE_PURPOSE.GENERAL;
  }
};

export const getRoleTemplateByPurpose = (
  purpose: WorkspacePurpose | null
): WorkspaceRoleTemplate => {
  const matched = WORKSPACE_ROLE_TEMPLATES.find(
    item => item.purpose === purpose
  );
  return matched ?? WORKSPACE_ROLE_TEMPLATES[0];
};

type ApiErrorLike = {
  message?: string;
  detail?: string | Array<{ msg?: string }>;
  response?: {
    data?: {
      message?: string;
      detail?: string | Array<{ msg?: string }>;
    };
  };
};

export const getWorkspaceApiErrorMessage = (
  error: unknown,
  fallback = 'Thao tác thất bại, vui lòng thử lại!'
): string => {
  if (!error || typeof error !== 'object') {
    return fallback;
  }

  const err = error as ApiErrorLike;
  const detail = err.detail ?? err.response?.data?.detail;

  if (Array.isArray(detail) && detail.length > 0 && detail[0]?.msg) {
    return detail[0].msg;
  }

  if (typeof detail === 'string' && detail.trim()) {
    return detail.replace(/^Value error,\s*/i, '');
  }

  const msg = err.message ?? err.response?.data?.message;
  if (typeof msg === 'string' && msg.trim()) {
    return msg;
  }

  return fallback;
};
