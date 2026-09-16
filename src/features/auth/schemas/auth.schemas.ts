import { boolean, type InferType, object, ref } from 'yup';

import { stringField } from '@/schemas/common';

export const authSchema = object({
  email: stringField.required('Vui lòng nhập email'),
  password: stringField
    .required('Vui lòng nhập mật khẩu')
    .min(6, 'Mật khẩu phải có ít nhất 6 ký tự'),
});

export type AuthLoginValues = InferType<typeof authSchema>;

export const initAuthLoginValues: AuthLoginValues = {
  email: '',
  password: '',
};

export const authRegisterSchema = object({
  fullName: stringField.required('Vui lòng nhập họ và tên'),
  email: stringField.required('Vui lòng nhập email'),
  identifier: stringField.required('Vui lòng nhập mã định danh'),
  password: stringField
    .required('Vui lòng nhập mật khẩu')
    .min(6, 'Mật khẩu phải có ít nhất 6 ký tự'),
  confirmPassword: stringField
    .required('Vui lòng xác nhận mật khẩu')
    .oneOf([ref('password')], 'Mật khẩu xác nhận không khớp'),
  agreeTerms: boolean()
    .oneOf([true], 'Vui lòng đồng ý với điều khoản')
    .required('Vui lòng đồng ý với điều khoản'),
});

export type AuthRegisterValues = InferType<typeof authRegisterSchema>;

export const initAuthRegisterValues: AuthRegisterValues = {
  fullName: '',
  email: '',
  identifier: '',
  password: '',
  confirmPassword: '',
  agreeTerms: false,
};
