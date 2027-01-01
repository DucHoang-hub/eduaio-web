import * as yup from 'yup';

export const bankAccountSchema = yup.object({
  bankBin: yup.string().trim().required('Vui lòng chọn ngân hàng nhận tiền'),
  bankShortName: yup.string().trim().required('Vui lòng chọn ngân hàng'),
  accountNumber: yup
    .string()
    .trim()
    .required('Vui lòng nhập số tài khoản')
    .matches(
      /^[A-Za-z0-9]{6,20}$/,
      'Số tài khoản chỉ gồm chữ/số và dài từ 6 đến 20 ký tự'
    ),
  accountName: yup
    .string()
    .trim()
    .required('Vui lòng nhập tên chủ tài khoản')
    .max(60, 'Tên chủ tài khoản tối đa 60 ký tự'),
});

export const monthlyReportSchema = yup.object({
  studentName: yup.string().trim().required('Thiếu tên học sinh'),
  parentName: yup.string().trim().required('Vui lòng nhập tên phụ huynh'),
  teacherName: yup.string().trim().required('Vui lòng nhập tên giáo viên'),
  algebraComment: yup
    .string()
    .trim()
    .max(600, 'Nhận xét Đại số tối đa 600 ký tự'),
  geometryComment: yup
    .string()
    .trim()
    .max(600, 'Nhận xét Hình học tối đa 600 ký tự'),
  homeworkStatus: yup
    .mixed<'COMPLETE' | 'INCOMPLETE' | 'NOT_DONE'>()
    .oneOf(['COMPLETE', 'INCOMPLETE', 'NOT_DONE'])
    .required('Vui lòng chọn tình trạng bài tập về nhà'),
  homeworkNote: yup.string().trim().max(300, 'Ghi chú BTVN tối đa 300 ký tự'),
  sessionsCount: yup
    .number()
    .min(0, 'Số buổi không hợp lệ')
    .max(60, 'Số buổi không vượt quá 60'),
  tuitionAmount: yup
    .number()
    .min(0, 'Học phí không thể nhỏ hơn 0')
    .required('Vui lòng nhập học phí tháng'),
  transferNote: yup
    .string()
    .trim()
    .required('Vui lòng nhập nội dung chuyển khoản')
    .max(50, 'Nội dung chuyển khoản tối đa 50 ký tự'),
  bankAccount: bankAccountSchema.required(),
});

export type BankAccountFormValues = yup.InferType<typeof bankAccountSchema>;
export type MonthlyReportFormValues = yup.InferType<typeof monthlyReportSchema>;
