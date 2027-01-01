import { message, Upload } from 'antd';
import dayjs from 'dayjs';
import { number, object } from 'yup';

import { MESSAGE_ERROR } from '@/constants/message.constants';
import { stringField } from '@/schemas/common';

import { CLASS_FORMAT_TYPE, CLASS_TYPE } from '../constants/teacher.constants';

export const fileExtensions = [
  'pdf',
  'doc',
  'docx',
  'xlsx',
  'xls',
  'csv',
  'jpg',
  'jpeg',
  'png',
];

export const studentListExtensions = ['csv', 'xlsx'];

export const validateUploadFile = (
  file: File,
  allowedExtensions: string[],
  maxSizeMb = 10
) => {
  const extension = file.name.split('.').pop()?.toLowerCase() ?? '';
  const isAccepted = allowedExtensions.includes(extension);
  const isValidSize = file.size / 1024 / 1024 <= maxSizeMb;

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

export const validateFile = (file: File) =>
  validateUploadFile(file, fileExtensions);

export const validateStudentListFile = (file: File) =>
  validateUploadFile(file, studentListExtensions);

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
  classType: stringField.nullable().optional(),
  className: stringField.required(MESSAGE_ERROR.ERR0000002),
  semester: stringField.when('classType', {
    is: (value: unknown) => value === CLASS_TYPE.TUTOR,
    then: schema => schema.nullable().optional(),
    otherwise: schema => schema.required(MESSAGE_ERROR.ERR0000002),
  }),
  academicYear: stringField.when('classType', {
    is: (value: unknown) => value === CLASS_TYPE.TUTOR,
    then: schema => schema.nullable().optional(),
    otherwise: schema => schema.required(MESSAGE_ERROR.ERR0000002),
  }),
  schoolLevel: stringField.required(MESSAGE_ERROR.ERR0000002),
  gradeLevel: stringField.required(MESSAGE_ERROR.ERR0000002),

  classCode: stringField.nullable().optional(),

  // Hình thức học / tổ chức
  organizationType: stringField.required(MESSAGE_ERROR.ERR0000002),
  room: stringField.when(['classType', 'organizationType'], {
    is: (classType: unknown, orgType: unknown) =>
      classType !== CLASS_TYPE.TUTOR &&
      (orgType === CLASS_FORMAT_TYPE.OFFLINE ||
        orgType === CLASS_FORMAT_TYPE.HYBRID),
    then: schema => schema.required(MESSAGE_ERROR.ERR0000002),
    otherwise: schema => schema.nullable().optional(),
  }),

  // Dành cho lớp gia sư / dạy kèm
  teachingLocation: stringField.when(['classType', 'organizationType'], {
    is: (classType: unknown, orgType: unknown) =>
      classType === CLASS_TYPE.TUTOR && orgType === CLASS_FORMAT_TYPE.OFFLINE,
    then: schema => schema.required(MESSAGE_ERROR.ERR0000002),
    otherwise: schema => schema.nullable().optional(),
  }),
  teachingLocationType: stringField.nullable().optional(),
  locationAddress: stringField.nullable().optional(),
});

export const scheduleSchema = object({
  content: stringField.required(MESSAGE_ERROR.ERR0000002),
  date: stringField.required(MESSAGE_ERROR.ERR0000002),
  startTime: stringField.required(MESSAGE_ERROR.ERR0000002),
  endTime: stringField.required(MESSAGE_ERROR.ERR0000002),
});

export const createAddStudentSchema = (isTutor: boolean) =>
  object({
    name: stringField.required(MESSAGE_ERROR.ERR0000002),
    studentId: isTutor
      ? stringField.nullable().optional()
      : stringField.required(MESSAGE_ERROR.ERR0000002),
    idStudent: stringField.nullable().optional(),
    gender: stringField.nullable().optional(),
    phone: stringField
      .nullable()
      .optional()
      .test(
        'valid-phone',
        'Số điện thoại không hợp lệ',
        value => !value || /^(0|\+84)[0-9]{8,10}$/.test(value)
      ),
    email: stringField.email('Email không hợp lệ').nullable().optional(),
    sessionFee: number()
      .nullable()
      .optional()
      .typeError('Học phí phải là số hợp lệ')
      .min(0, 'Học phí phải lớn hơn hoặc bằng 0'),
    color: stringField.nullable().optional(),
  });

export const addStudentSchema = createAddStudentSchema(false);
