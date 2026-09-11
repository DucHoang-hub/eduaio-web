import {
  ArrowRightOutlined,
  BankOutlined,
  LockOutlined,
  MailOutlined,
} from '@ant-design/icons';
import debounce from 'lodash.debounce';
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

import InfoCard from '../../components/InfoCard/InfoCard';
import {
  type AuthLoginValues,
  authSchema,
  initAuthLoginValues,
} from '../../schemas/auth.schemas';
import { usePostAuthLogin } from '../../services/auth.services';

const LoginScreen = () => {
  const [form] = useForm();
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
      <div className="relative z-10 flex flex-1 items-center justify-center">
        <div className="flex w-full max-w-4xl overflow-hidden rounded-3xl bg-white shadow-2xl">
          <div className="relative hidden w-5/12 flex-col justify-between bg-[#132c4e] p-10 text-white md:flex">
            <div>
              <div className="flex items-center gap-2">
                <LogoEdu
                  height={32}
                  width={32}
                  className="text-white fill-current"
                />
                <span className="text-2xl font-bold tracking-tight">
                  EduAio
                </span>
              </div>

              <h2 className="mt-8 text-2xl font-bold leading-tight">
                Nâng tầm trải nghiệm giáo dục với trí tuệ nhân tạo.
              </h2>
              <p className="mt-4 text-sm text-slate-300">
                Hệ thống quản lý học tập thông minh dành riêng cho Trợ giảng và
                Sinh viên.
              </p>
            </div>

            <InfoCard />
          </div>

          <div className="flex flex-1 flex-col justify-center p-8 md:p-12">
            <div className="mb-8">
              <h1 className="text-4xl font-bold text-gray-900">
                Chào mừng trở lại
              </h1>
            </div>

            <AppForm
              form={form}
              onFinish={handleSubmitForm}
              schema={authSchema}
              initialValues={initAuthLoginValues}
              className="mt-6 flex flex-col gap-5"
            >
              <FormField
                label={
                  <span className="text-xs font-semibold text-gray-600 tracking-wide">
                    Username or Email
                  </span>
                }
                name="email"
              >
                <InputField
                  placeholder="example@university.edu.vn"
                  prefix={<MailOutlined className="text-gray-400 mr-1" />}
                  size="large"
                  className="rounded-lg !bg-gray-50/60"
                />
              </FormField>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-semibold text-gray-600 tracking-wide">
                    Password
                  </span>
                </div>
                <FormField name="password" noStyle>
                  <InputPasswordField
                    placeholder="••••••••"
                    prefix={<LockOutlined className="text-gray-400 mr-1" />}
                    size="large"
                    className="rounded-lg !bg-gray-50/60"
                  />
                </FormField>
                <a
                  href="#forgot-password"
                  className="text-xs font-medium text-gray-700 hover:text-blue-600"
                >
                  Quên mật khẩu?
                </a>
                <p className="mt-6 text-center text-xs text-gray-500">
                  <Link
                    to="/register"
                    className="font-semibold text-gray-900 hover:underline"
                  >
                    Đăng ký tài khoản
                  </Link>
                </p>
              </div>

              <div className="flex items-center pt-1">
                <CheckboxField className="text-xs text-gray-500">
                  Ghi nhớ
                </CheckboxField>
              </div>

              <FormAction className="!mt-6">
                <AppButton
                  type="primary"
                  htmlType="submit"
                  loading={isPending}
                  block
                  size="large"
                  className="flex items-center justify-center gap-2 !h-11 !rounded-lg !bg-[#0f2848] hover:!bg-[#173a66]"
                >
                  <span className="font-semibold">Đăng nhập</span>
                  <ArrowRightOutlined />
                </AppButton>
              </FormAction>
            </AppForm>

            <div className="relative my-6 text-center">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200" />
              </div>
              <span className="relative bg-white px-3 text-[11px] font-medium tracking-wider text-gray-400 uppercase">
                HOẶC ĐĂNG NHẬP VỚI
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
                SSO
              </button>
            </div>

            {/* Contact Admin */}
            <p className="mt-8 text-center text-xs text-gray-500">
              Chưa có tài khoản?{' '}
              <a
                href="#support"
                className="font-semibold text-gray-900 hover:underline"
              >
                Liên hệ quản trị viên
              </a>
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

export default LoginScreen;
