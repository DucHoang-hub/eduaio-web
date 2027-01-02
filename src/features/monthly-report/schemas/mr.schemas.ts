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

export const bankAccountUpdateSchema = bankAccountSchema.shape({
  currentPassword: yup
    .string()
    .required('Vui lòng nhập mật khẩu hiện tại để xác thực')
    .min(1, 'Vui lòng nhập mật khẩu hiện tại để xác thực'),
});

export const monthlyReportSchema = yup.object({
  studentName: yup.string().trim().required('Thiếu tên học sinh'),
  parentName: yup.string().trim().required('Vui lòng nhập tên phụ huynh'),
  teacherName: yup.string().trim().required('Vui lòng nhập tên giáo viên'),
  algebraComment: yup
    .string()
    .trim()
    .max(600, 'Nhận xét Đại số tối đa 600 ký tự')
    .optional(),
  geometryComment: yup
    .string()
    .trim()
    .max(600, 'Nhận xét Hình học tối đa 600 ký tự')
    .optional(),
  homeworkStatus: yup
    .mixed<'COMPLETE' | 'INCOMPLETE' | 'NOT_DONE'>()
    .oneOf(['COMPLETE', 'INCOMPLETE', 'NOT_DONE'])
    .optional(),
  homeworkNote: yup
    .string()
    .trim()
    .max(300, 'Ghi chú BTVN tối đa 300 ký tự')
    .optional(),
  sessionsCount: yup
    .number()
    .min(0, 'Số buổi không hợp lệ')
    .max(60, 'Số buổi không vượt quá 60')
    .optional(),
  sessionFee: yup
    .number()
    .min(0, 'Đơn giá buổi học không thể nhỏ hơn 0')
    .optional(),
  tuitionAmount: yup
    .number()
    .min(0, 'Học phí không thể nhỏ hơn 0')
    .required('Vui lòng nhập học phí tháng'),
  transferNote: yup
    .string()
    .trim()
    .required('Vui lòng nhập nội dung chuyển khoản')
    .max(50, 'Nội dung chuyển khoản tối đa 50 ký tự'),
});

export const createMarkPaidSchema = (expectedAmount: number) =>
  yup.object({
    paymentMethod: yup
      .mixed<'TRANSFER' | 'CASH'>()
      .oneOf(['TRANSFER', 'CASH'])
      .required('Vui lòng chọn phương thức thanh toán'),
    paidAmount: yup
      .number()
      .typeError('Vui lòng nhập số tiền thực nhận hợp lệ')
      .required('Vui lòng nhập số tiền thực nhận')
      .moreThan(0, 'Số tiền thực nhận phải lớn hơn 0'),
    transactionRef: yup
      .string()
      .trim()
      .when('paymentMethod', {
        is: 'TRANSFER',
        then: schema =>
          schema
            .required('Vui lòng nhập mã giao dịch / nội dung xác nhận CK')
            .min(3, 'Mã giao dịch phải có ít nhất 3 ký tự')
            .max(100, 'Mã giao dịch tối đa 100 ký tự'),
        otherwise: schema => schema.max(100, 'Mã giao dịch tối đa 100 ký tự'),
      }),
    paymentNote: yup
      .string()
      .trim()
      .max(500, 'Ghi chú thanh toán tối đa 500 ký tự')
      .test(
        'require-note-on-mismatch',
        'Vui lòng nhập ghi chú khi số tiền thực nhận khác học phí dự kiến',
        function (value) {
          const paid = Number(this.parent.paidAmount ?? 0);
          if (expectedAmount > 0 && paid > 0 && paid !== expectedAmount) {
            return Boolean(value && value.trim().length > 0);
          }
          return true;
        }
      ),
  });

export type BankAccountFormValues = yup.InferType<typeof bankAccountSchema>;
export type BankAccountUpdateFormValues = yup.InferType<
  typeof bankAccountUpdateSchema
>;
export type MonthlyReportFormValues = yup.InferType<typeof monthlyReportSchema>;
