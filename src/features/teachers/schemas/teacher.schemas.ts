import { object } from 'yup';

import { MESSAGE_ERROR } from '@/constants/message.constants';
import { stringField } from '@/schemas/common';

import { CLASS_FORMAT_TYPE } from '../constants/teacher.constants';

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
