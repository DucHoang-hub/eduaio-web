import type {
  CreateBoardFormValues,
  CreateBoardRequest,
  QuickNotifyFormValues,
  SendQuickNotifyRequest,
} from '../types/workspace.types';

export const convertRequestCreateBoard = (
  values: CreateBoardFormValues
): CreateBoardRequest => {
  const trimmedDesc = values.description?.trim();

  return {
    boardName: values.boardName.trim(),
    description: trimmedDesc ? trimmedDesc : undefined,
  };
};

export const convertRequestQuickNotify = (
  values: QuickNotifyFormValues
): SendQuickNotifyRequest => {
  return {
    classId: values.classId || undefined,
    recipientType: values.recipientType,
    channel: values.channel,
    title: values.title.trim(),
    content: values.content.trim(),
  };
};
