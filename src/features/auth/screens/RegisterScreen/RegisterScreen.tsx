import {
  ArrowRightOutlined,
  BankOutlined,
  IdcardOutlined,
  LineChartOutlined,
  LockOutlined,
  MailOutlined,
  RobotOutlined,
  SafetyCertificateOutlined,
  SyncOutlined,
  UserOutlined,
} from '@ant-design/icons';
import debounce from 'lodash.debounce';
import { useState } from 'react';
import { Link } from 'react-router';

import LogoEdu from '@/assets/svg/logo-eduaio.svg?react';
import AppButton from '@/components/AppButton/AppButton';
import AppMessage from '@/components/AppMessage/AppMessage';
import {
  AppForm,
  CheckboxField,
  FormAction,
  FormField,
  InputField,
  InputPasswordField,
  useForm,
} from '@/components/Form';
import { TIME_DELAY } from '@/constants/app.constants';

import {
  type AuthLoginValues,
  authSchema,
  initAuthLoginValues,
} from '../../schemas/auth.schemas';
import { usePostAuthLogin } from '../../services/auth.services';

const RegisterScreen = () => {
  const [form] = useForm();
  const [role, setRole] = useState('student');
  const { mutate: postAuthLogin, isPending } = usePostAuthLogin();

  const handleSubmitForm = debounce((values: AuthLoginValues) => {
    postAuthLogin(values, {
      onError: error => AppMessage.error(error.message),
    });
  }, TIME_DELAY);

  return (
    <div className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#f4f7f9] p-6">
      <div className="pointer-events-none absolute -top-32 -left-32 h-[500px] w-[550px] rounded-full bg-[#94a3b8]/60 blur-[100px]" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 h-[600px] w-[600px] rounded-full bg-[#6ee7b7]/60 blur-[110px]" />

      <div className="relative z-10 flex flex-1 items-center justify-center py-4">
        <div className="flex w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-2xl">
          <div className="relative hidden w-5/12 flex-col justify-between bg-[#132c4e] p-10 text-white md:flex">
            <div>
              <div className="flex items-center gap-2">
                <LogoEdu
                  height={32}
                  width={32}
                  className="text-white fill-current"
                />
                <span className="text-2xl font-bold tracking-tight">
                  EduSync AI
                </span>
              </div>

              <h2 className="mt-8 text-2xl font-bold leading-snug">
                Bắt đầu hành trình giáo dục thông minh với EduSync AI.
              </h2>
              <p className="mt-3 text-xs leading-relaxed text-slate-300">
                Tham gia cùng hàng nghìn Giảng viên, Sinh viên và Phụ huynh xây
                dựng môi trường học thuật số thế hệ mới.
              </p>

              <div className="mt-8 flex flex-col gap-5">
                <div className="flex items-start gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-blue-300">
                    <RobotOutlined className="text-base" />
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-white">
                      Trợ giảng AI hỗ trợ giải đáp 24/7
                    </h4>
                    <p className="mt-0.5 text-[11px] text-slate-300">
                      Hỗ trợ tra cứu kiến thức và giải đáp thắc mắc liên tục.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-blue-300">
                    <LineChartOutlined className="text-base" />
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-white">
                      Theo dõi học tập và điểm số trực quan
                    </h4>
                    <p className="mt-0.5 text-[11px] text-slate-300">
                      Phân tích lộ trình và tiến độ qua biểu đồ thống kê chuyên
                      sâu.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-blue-300">
                    <SyncOutlined className="text-base" />
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-white">
                      Kết nối đa chiều tức thì
                    </h4>
                    <p className="mt-0.5 text-[11px] text-slate-300">
                      Gắn kết Nhà trường - Sinh viên - Phụ huynh trên cùng một
                      nền tảng.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-2xl bg-white/10 p-4 backdrop-blur-sm">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/15 text-blue-200">
                  <SafetyCertificateOutlined className="text-lg" />
                </div>
                <div>
                  <h5 className="text-xs font-bold uppercase tracking-wider text-white">
                    Bảo mật chuẩn quốc tế
                  </h5>
                  <p className="mt-0.5 text-[11px] text-slate-300">
                    Dữ liệu cá nhân và điểm học thuật được mã hóa an toàn
                    256-bit.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-1 flex-col justify-center p-8 md:p-12">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Tạo tài khoản mới
              </h1>
              <p className="mt-1 text-xs text-gray-500">
                Điền thông tin bên dưới để bắt đầu trải nghiệm hệ thống
              </p>
            </div>

            <div className="mt-6 flex flex-col gap-1.5">
              <span className="text-[11px] font-semibold tracking-wide text-gray-600 uppercase">
                Bạn tham gia với vai trò
              </span>
              <div className="flex rounded-xl bg-slate-100 p-1">
                <button
                  type="button"
                  onClick={() => setRole('student')}
                  className={`flex-1 rounded-lg py-2 text-xs font-semibold transition ${
                    role === 'student'
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-gray-500 hover:text-slate-800'
                  }`}
                >
                  Sinh viên
                </button>
                <button
                  type="button"
                  onClick={() => setRole('teacher')}
                  className={`flex-1 rounded-lg py-2 text-xs font-semibold transition ${
                    role === 'teacher'
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-gray-500 hover:text-slate-800'
                  }`}
                >
                  Giảng viên
                </button>
                <button
                  type="button"
                  onClick={() => setRole('parent')}
                  className={`flex-1 rounded-lg py-2 text-xs font-semibold transition ${
                    role === 'parent'
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-gray-500 hover:text-slate-800'
                  }`}
                >
                  Phụ huynh
                </button>
              </div>
            </div>

            <AppForm
              form={form}
              onFinish={handleSubmitForm}
              schema={authSchema}
              initialValues={initAuthLoginValues}
              className="mt-4 flex flex-col gap-3.5"
            >
              <div className="flex flex-col gap-1">
                <label className="text-[11px] font-semibold tracking-wide text-gray-600 uppercase">
                  Họ và tên
                </label>
                <FormField name="fullName" className="!mb-0">
                  <InputField
                    placeholder="Nguyễn Văn A"
                    prefix={<UserOutlined className="text-gray-400 mr-1" />}
                    size="large"
                    className="rounded-lg !bg-gray-50/60"
                  />
                </FormField>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="flex flex-col gap-1">
                  <label className="text-[11px] font-semibold tracking-wide text-gray-600 uppercase">
                    Email
                  </label>
                  <FormField name="email" className="!mb-0">
                    <InputField
                      placeholder="ten@university.edu.vn"
                      prefix={<MailOutlined className="text-gray-400 mr-1" />}
                      size="large"
                      className="rounded-lg !bg-gray-50/60"
                    />
                  </FormField>
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-[11px] font-semibold tracking-wide text-gray-600 uppercase">
                    Mã định danh
                  </label>
                  <FormField name="identifier" className="!mb-0">
                    <InputField
                      placeholder="Mã SV / GV / SĐT"
                      prefix={<IdcardOutlined className="text-gray-400 mr-1" />}
                      size="large"
                      className="rounded-lg !bg-gray-50/60"
                    />
                  </FormField>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="flex flex-col gap-1">
                  <label className="text-[11px] font-semibold tracking-wide text-gray-600 uppercase">
                    Mật khẩu
                  </label>
                  <FormField name="password" className="!mb-0">
                    <InputPasswordField
                      placeholder="••••••••"
                      prefix={<LockOutlined className="text-gray-400 mr-1" />}
                      size="large"
                      className="rounded-lg !bg-gray-50/60"
                    />
                  </FormField>
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-[11px] font-semibold tracking-wide text-gray-600 uppercase">
                    Xác nhận MK
                  </label>
                  <FormField name="confirmPassword" className="!mb-0">
                    <InputPasswordField
                      placeholder="••••••••"
                      prefix={<LockOutlined className="text-gray-400 mr-1" />}
                      size="large"
                      className="rounded-lg !bg-gray-50/60"
                    />
                  </FormField>
                </div>
              </div>

              <div className="flex items-start pt-1">
                <CheckboxField
                  name="agreeTerms"
                  className="text-xs text-gray-500"
                >
                  Tôi đồng ý với{' '}
                  <a href="#terms" className="text-slate-800 underline">
                    Điều khoản dịch vụ
                  </a>{' '}
                  và{' '}
                  <a href="#privacy" className="text-slate-800 underline">
                    Chính sách bảo mật
                  </a>{' '}
                  của EduSync AI.
                </CheckboxField>
              </div>

              {/* Nút Đăng ký */}
              <FormAction className="!mt-2">
                <AppButton
                  type="primary"
                  htmlType="submit"
                  loading={isPending}
                  block
                  size="large"
                  className="flex items-center justify-center gap-2 !h-11 !rounded-lg !bg-[#0f2848] hover:!bg-[#173a66]"
                >
                  <span className="font-semibold">Đăng ký tài khoản</span>
                  <ArrowRightOutlined />
                </AppButton>
              </FormAction>
            </AppForm>

            <div className="relative my-5 text-center">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200" />
              </div>
              <span className="relative bg-white px-3 text-[11px] font-medium tracking-wider text-gray-400 uppercase">
                HOẶC ĐĂNG KÝ VỚI
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                className="flex items-center justify-center gap-2 rounded-lg border border-gray-200 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
              >
                <img
                  src="https://www.svgrepo.com/show/475656/google-color.svg"
                  alt="Google"
                  className="h-4 w-4"
                />
                Google
              </button>
              <button
                type="button"
                className="flex items-center justify-center gap-2 rounded-lg border border-gray-200 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
              >
                <BankOutlined className="text-base text-gray-700" />
                SSO Trường
              </button>
            </div>

            <p className="mt-6 text-center text-xs text-gray-500">
              Đã có tài khoản?{' '}
              <Link
                to="/login"
                className="font-semibold text-gray-900 hover:underline"
              >
                Đăng nhập ngay
              </Link>
            </p>
          </div>
        </div>
      </div>

      <footer className="mt-4 flex flex-wrap items-center justify-center gap-6 text-xs text-gray-500">
        <a href="#terms" className="hover:underline">
          Điều khoản dịch vụ
        </a>
        <a href="#privacy" className="hover:underline">
          Chính sách bảo mật
        </a>
        <a href="#help" className="hover:underline">
          Trung tâm dịch vụ
        </a>
        <span>@2026 EduAio AI Team</span>
      </footer>
    </div>
  );
};
export default RegisterScreen;
