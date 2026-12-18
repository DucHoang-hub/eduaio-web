import { boolean, type InferType, object, ref } from 'yup';

import { MESSAGE_ERROR } from '@/constants/message.constants';
import { stringField } from '@/schemas/common';

export const authSchema = object({
  email: stringField.required(MESSAGE_ERROR.ERR0000002),
  password: stringField
    .required(MESSAGE_ERROR.ERR0000002)
    .min(6, 'Mật khẩu phải có ít nhất 6 ký tự'),
});

export type AuthLoginValues = InferType<typeof authSchema>;

export const initAuthLoginValues: AuthLoginValues = {
  email: '',
  password: '',
};

export const authRegisterSchema = object({
  role: stringField
    .oneOf(['TEACHER'], 'Hiện tại chỉ hỗ trợ đăng ký tài khoản Giảng viên')
    .required('Vui lòng chọn vai trò đăng ký'),
  fullName: stringField.required(MESSAGE_ERROR.ERR0000002),
  email: stringField
    .email('Email không đúng định dạng')
    .required(MESSAGE_ERROR.ERR0000002),
  identifier: stringField.required(MESSAGE_ERROR.ERR0000002),
  password: stringField
    .required(MESSAGE_ERROR.ERR0000002)
    .min(6, 'Mật khẩu phải có ít nhất 6 ký tự'),
  confirmPassword: stringField
    .required(MESSAGE_ERROR.ERR0000002)
    .oneOf([ref('password')], 'Mật khẩu xác nhận không khớp'),
  agreeTerms: boolean()
    .oneOf([true], 'Vui lòng đồng ý với điều khoản')
    .required(MESSAGE_ERROR.ERR0000002),
});

export type AuthRegisterValues = InferType<typeof authRegisterSchema>;

export const initAuthRegisterValues: Partial<AuthRegisterValues> = {
  role: 'TEACHER',
  fullName: '',
  email: '',
  identifier: '',
  password: '',
  confirmPassword: '',
  agreeTerms: false,
};
