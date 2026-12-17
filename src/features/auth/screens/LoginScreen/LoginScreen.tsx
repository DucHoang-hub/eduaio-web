import {
  ArrowRightOutlined,
  BankOutlined,
  GoogleOutlined,
  LockOutlined,
  MailOutlined,
} from '@ant-design/icons';
import debounce from 'lodash.debounce';
import { useNavigate } from 'react-router';

import LogoEdu from '@/assets/svgs/logo-eduaio.svg?react';
import AppButton from '@/components/AppButton/AppButton';
import AppLinkButton from '@/components/AppLinkButton/AppLinkButton';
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

import AuthFooter from '../../components/AuthFooter/AuthFooter';
import InfoCard from '../../components/InfoCard/InfoCard';
import { AuthPaths } from '../../constants';
import {
  type AuthLoginValues,
  authSchema,
  initAuthLoginValues,
} from '../../schemas/auth.schemas';
import { usePostAuthLogin } from '../../services/auth.services';
import {
  extractUserRoles,
  getDefaultPathForRole,
} from '../../stores/auth.store';

const LoginScreen = () => {
  const navigate = useNavigate();
  const [form] = useForm();
  const { mutate: postAuthLogin, isPending } = usePostAuthLogin();

  const handleSubmitForm = debounce((values: AuthLoginValues) => {
    postAuthLogin(values, {
      onSuccess: data => {
        const { role } = extractUserRoles(data.user);
        const targetPath = getDefaultPathForRole(role);
        navigate(targetPath, { replace: true });
      },
      onError: error =>
        AppMessage.error(
          error?.message || 'Đăng nhập thất bại. Vui lòng thử lại!'
        ),
    });
  }, TIME_DELAY);

  return (
    <div className="relative flex w-full flex-1 flex-col justify-between px-6">
      <div className="relative z-10 flex flex-1 items-center justify-center">
        <div className="flex w-full max-w-4xl overflow-hidden rounded-3xl bg-white shadow-2xl">
          <div className="relative hidden w-5/12 flex-col justify-between bg-[#132c4e] p-10 text-white md:flex">
            <div>
              <LogoEdu
                aria-label="EduAio"
                className="mx-auto block h-auto w-44 max-w-full"
              />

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
              <h1 className="text-center text-4xl font-bold text-gray-900">
                Đăng nhập
              </h1>
            </div>

            <AppForm
              form={form}
              onFinish={handleSubmitForm}
              schema={authSchema}
              initialValues={initAuthLoginValues}
              className="mt-6 flex flex-col gap-5"
            >
              <FormField label="Tên đăng nhập hoặc email" name="email">
                <InputField
                  placeholder="example@university.edu.vn"
                  prefix={<MailOutlined className="text-gray-400 mr-1" />}
                />
              </FormField>

              <FormField label="Mật khẩu" name="password">
                <InputPasswordField
                  placeholder="••••••••"
                  prefix={<LockOutlined className="text-gray-400 mr-1" />}
                />
              </FormField>

              <div className="flex items-center justify-between">
                <CheckboxField>Ghi nhớ</CheckboxField>
                <AppLinkButton type="link" to={AuthPaths.REGISTER}>
                  Quên mật khẩu
                </AppLinkButton>
              </div>

              <FormAction className="!mt-6">
                <AppButton
                  type="primary"
                  htmlType="submit"
                  loading={isPending}
                  block
                  size="large"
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
              <AppButton icon={<GoogleOutlined />}>Google</AppButton>
              <AppButton icon={<BankOutlined />}>SSO</AppButton>
            </div>

            <p className="mt-8 text-center text-xs text-gray-500">
              Chưa có tài khoản?
              <AppLinkButton type="link" to={AuthPaths.REGISTER}>
                Đăng ký tài khoản
              </AppLinkButton>
            </p>
          </div>
        </div>
      </div>

      <AuthFooter />
    </div>
  );
};

export default LoginScreen;
