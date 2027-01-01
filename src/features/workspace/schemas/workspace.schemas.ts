import { object } from 'yup';

import { stringField } from '@/schemas/common';

import { WORKSPACE_PURPOSE } from '../constants/workspace.constants';
import type {
  CreateBoardFormValues,
  QuickNotifyFormValues,
} from '../types/workspace.types';

export const createBoardSchema = object({
  boardName: stringField
    .required('Vui lòng nhập tên không gian')
    .max(100, 'Tên không gian tối đa 100 ký tự'),
  description: stringField.max(250, 'Mô tả tối đa 250 ký tự').optional(),
});

export const createBoardInitValues: CreateBoardFormValues = {
  boardName: '',
  description: '',
};

export const quickNotifySchema = object({
  classId: stringField.optional(),
  recipientType: stringField
    .oneOf(['PARENTS', 'STUDENTS', 'ALL'], 'Đối tượng nhận không hợp lệ')
    .required('Vui lòng chọn đối tượng nhận'),
  channel: stringField
    .oneOf(['EMAIL', 'SMS', 'ZALO'], 'Kênh gửi không hợp lệ')
    .required('Vui lòng chọn kênh gửi'),
  title: stringField
    .required('Vui lòng nhập tiêu đề thông báo')
    .max(120, 'Tiêu đề tối đa 120 ký tự'),
  content: stringField
    .required('Vui lòng nhập nội dung thông báo')
    .max(1000, 'Nội dung tối đa 1000 ký tự'),
});

export const quickNotifyInitValues: QuickNotifyFormValues = {
  classId: undefined,
  recipientType: 'PARENTS',
  channel: 'ZALO',
  title: '',
  content: '',
};

export const VALID_WORKSPACE_PURPOSES = [
  WORKSPACE_PURPOSE.TEACHER,
  WORKSPACE_PURPOSE.STUDENT,
  WORKSPACE_PURPOSE.PARENT,
  WORKSPACE_PURPOSE.GENERAL,
] as const;
