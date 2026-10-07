import { message, Upload } from 'antd';
import dayjs from 'dayjs';
import { object } from 'yup';

import { MESSAGE_ERROR } from '@/constants/message.constants';
import { stringField } from '@/schemas/common';

import { CLASS_FORMAT_TYPE } from '../constants/teacher.constants';

export const fileExtensions = [
  'pdf',
  'doc',
  'docx',
  'xlsx',
  'jpg',
  'jpeg',
  'png',
];

export const validateFile = (file: File) => {
  const extension = file.name.split('.').pop()?.toLowerCase() ?? '';
  const isAccepted = fileExtensions.includes(extension);
  const isValidSize = file.size / 1024 / 1024 <= 10;

  if (!isAccepted) {
    message.error(MESSAGE_ERROR.ERR0000003);
    return Upload.LIST_IGNORE;
  }

  if (!isValidSize) {
    message.error(MESSAGE_ERROR.ERR0000004);
    return Upload.LIST_IGNORE;
  }

  return false;
};

export const getWeekdayLabel = (dateStr: string): string => {
  const d = dayjs(dateStr);
  if (!d.isValid()) return '';
  const weekdays = [
    'Chủ Nhật',
    'Thứ Hai',
    'Thứ Ba',
    'Thứ Tư',
    'Thứ Năm',
    'Thứ Sáu',
    'Thứ Bảy',
  ];
  return weekdays[d.day()] || '';
};

export const classCreateSchema = object({
  className: stringField.required(MESSAGE_ERROR.ERR0000002),
  semester: stringField.required(MESSAGE_ERROR.ERR0000002),
  academicYear: stringField.required(MESSAGE_ERROR.ERR0000002),
  gradeLevel: stringField.required(MESSAGE_ERROR.ERR0000002),
  organizationType: stringField.required(MESSAGE_ERROR.ERR0000002),
  schoolLevel: stringField.required(MESSAGE_ERROR.ERR0000002),
  room: stringField.when('organizationType', {
    is: (value: unknown) =>
      value === CLASS_FORMAT_TYPE.OFFLINE || value === CLASS_FORMAT_TYPE.HYBRID,
    then: schema => schema.required(MESSAGE_ERROR.ERR0000002),
  }),
});

export const scheduleSchema = object({
  content: stringField.required(MESSAGE_ERROR.ERR0000002),
  date: stringField.required(MESSAGE_ERROR.ERR0000002),
  startTime: stringField.required(MESSAGE_ERROR.ERR0000002),
  endTime: stringField.required(MESSAGE_ERROR.ERR0000002),
});
