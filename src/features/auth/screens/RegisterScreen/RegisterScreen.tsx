import {
  ArrowRightOutlined,
  BankOutlined,
  GoogleOutlined,
  IdcardOutlined,
  LineChartOutlined,
  LockOutlined,
  MailOutlined,
  RobotOutlined,
  SafetyCertificateOutlined,
  SyncOutlined,
  UserOutlined,
} from '@ant-design/icons';
import { Form } from 'antd';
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

import AuthFooter from '../../components/AuthFooter/AuthFooter';
import { AuthPaths } from '../../constants/auth.paths';
import {
  authRegisterSchema,
  type AuthRegisterValues,
  initAuthRegisterValues,
} from '../../schemas/auth.schemas';
import { usePostAuthRegister } from '../../services/auth.services';

const RegisterScreen = () => {
  const [form] = useForm();
  const navigate = useNavigate();
  const selectedRole = Form.useWatch('role', form) ?? 'TEACHER';
  const { mutate: postAuthRegister, isPending } = usePostAuthRegister();

  const handleSubmitForm = (values: AuthRegisterValues) => {
    if (isPending) return;

    const payload = {
      ...values,
      role: 'TEACHER' as const,
      identifierCode: values.identifier,
    };

    postAuthRegister(payload, {
      onSuccess: () => {
        AppMessage.success('Đăng ký tài khoản giảng viên thành công!');
        navigate(AuthPaths.LOGIN, { replace: true });
      },
      onError: error =>
        AppMessage.error(
          error?.message || 'Đăng ký tài khoản thất bại. Vui lòng thử lại!'
        ),
    });
  };

  return (
    <div className="relative flex w-full flex-1 flex-col justify-between px-6">
      <div className="relative z-10 flex flex-1 items-center justify-center py-4">
        <div className="flex w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-2xl">
          <div className="relative hidden w-5/12 flex-col justify-between bg-[#132c4e] p-10 text-white md:flex">
            <div>
              <LogoEdu
                aria-label="EduAio"
                className="mx-auto block h-auto w-44 max-w-full"
              />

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

          <div className="flex min-w-0 flex-1 flex-col justify-center p-6 md:p-10">
            <h1 className="text-center text-3xl font-bold text-gray-900">
              Tạo tài khoản mới
            </h1>

            <AppForm
              form={form}
              onFinish={handleSubmitForm}
              schema={authRegisterSchema}
              initialValues={initAuthRegisterValues}
              className="mt-4 flex flex-col gap-3.5"
            >
              <FormField name="role" label="Bạn tham gia với vai trò">
                <div>
                  <div className="flex gap-3">
                    <AppButton className="flex-1" type="default" disabled>
                      Sinh viên
                    </AppButton>
                    <AppButton
                      className="flex-1"
                      type={selectedRole === 'TEACHER' ? 'primary' : 'default'}
                      onClick={() => form.setFieldValue('role', 'TEACHER')}
                    >
                      Giảng viên
                    </AppButton>
                    <AppButton className="flex-1" type="default" disabled>
                      Phụ huynh
                    </AppButton>
                  </div>
                  <p className="mt-1.5 text-xs text-gray-500">
                    Hiện tại chỉ hỗ trợ đăng ký tài khoản Giảng viên.
                  </p>
                </div>
              </FormField>

              <div className="flex flex-col gap-1">
                <FormField label="Họ và tên" name="fullName">
                  <InputField
                    placeholder="Nguyễn Văn A"
                    prefix={<UserOutlined className="text-gray-400 mr-1" />}
                    size="large"
                  />
                </FormField>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <FormField label="Email" name="email">
                  <InputField
                    placeholder="ten@university.edu.vn"
                    prefix={<MailOutlined className="text-gray-400 mr-1" />}
                    size="large"
                    autoComplete="nope"
                  />
                </FormField>
                <FormField
                  label={
                    selectedRole === 'STUDENT'
                      ? 'Mã sinh viên'
                      : selectedRole === 'TEACHER'
                        ? 'Mã giảng viên'
                        : 'Mã sinh viên'
                  }
                  name="identifier"
                >
                  <InputField
                    placeholder={
                      selectedRole === 'STUDENT'
                        ? 'VD: B21DCCN001'
                        : selectedRole === 'TEACHER'
                          ? 'VD: GV0123'
                          : 'VD: 001200012345'
                    }
                    prefix={<IdcardOutlined className="text-gray-400 mr-1" />}
                    size="large"
                  />
                </FormField>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <FormField label="Mật khẩu" name="password">
                  <InputPasswordField
                    placeholder="••••••••"
                    prefix={<LockOutlined className="text-gray-400 mr-1" />}
                    size="large"
                  />
                </FormField>
                <FormField label="Xác nhận mật khẩu" name="confirmPassword">
                  <InputPasswordField
                    placeholder="••••••••"
                    prefix={<LockOutlined className="text-gray-400 mr-1" />}
                    size="large"
                  />
                </FormField>
              </div>

              <FormField name="agreeTerms" valuePropName="checked">
                <CheckboxField className="text-xs text-gray-500">
                  Tôi đồng ý với
                  <AppLinkButton type="link" to={AuthPaths.REGISTER}>
                    Điều khoản dịch vụ
                  </AppLinkButton>
                  và
                  <AppLinkButton type="link" to={AuthPaths.REGISTER}>
                    Chính sách bảo mật
                  </AppLinkButton>
                  của EduSync AI.
                </CheckboxField>
              </FormField>

              <FormAction className="!mt-2">
                <AppButton
                  type="primary"
                  htmlType="submit"
                  loading={isPending}
                  block
                  size="large"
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
              <AppButton icon={<GoogleOutlined />}>Google</AppButton>
              <AppButton icon={<BankOutlined />}>SSO Trường</AppButton>
            </div>

            <p className="mt-6 text-center text-xs text-gray-500">
              Đã có tài khoản?
              <AppLinkButton type="link" to={AuthPaths.LOGIN}>
                Đăng nhập ngay
              </AppLinkButton>
            </p>
          </div>
        </div>
      </div>
      <AuthFooter />
    </div>
  );
};
export default RegisterScreen;
