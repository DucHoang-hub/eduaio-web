import { type InferType, object } from 'yup';

import { stringField } from '@/schemas/common';

export const authLoginSchema = object({
  email: stringField.required('Vui lòng nhập email'),
  password: stringField
    .required('Vui lòng nhập mật khẩu')
    .min(6, 'Mật khẩu phải có ít nhất 6 ký tự'),
});

export type AuthLoginValues = InferType<typeof authLoginSchema>;

export const initAuthLoginValues: AuthLoginValues = {
  email: '',
  password: '',
};
