import { LockOutlined, UserOutlined } from '@ant-design/icons';
import debounce from 'lodash.debounce';

import AppButton from '@/components/AppButton/AppButton';
import AppMessage from '@/components/AppMessage/AppMessage';
import {
  AppForm,
  FormAction,
  FormField,
  InputField,
  InputPasswordField,
  useForm,
} from '@/components/Form';
import { TIME_DELAY } from '@/constants/app.constants';

import {
  authLoginSchema,
  type AuthLoginValues,
  initAuthLoginValues,
} from '../../schemas/auth.schemas';
import { usePostAuthLogin } from '../../services/auth.services';

const LoginScreen = () => {
  const [form] = useForm();
  const { mutate: postAuthLogin } = usePostAuthLogin();

  const handleSubmitForm = debounce((values: AuthLoginValues) => {
    postAuthLogin(values, {
      onError: error => AppMessage.error(error.message),
    });
  }, TIME_DELAY);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="w-full max-w-md rounded-lg bg-white p-8 shadow-md">
        <div className="flex items-center justify-center flex-col gap-3 mb-6">
          <h1 className="text-center text-3xl font-bold text-gray-800">
            Đăng nhập
          </h1>

          <img
            src="https://hcmfpt.vn/vnt_upload/about/FPT_Telecom_logo.svg"
            alt="log-fpt"
            className="h-7.5"
          />
        </div>

        <AppForm
          form={form}
          onFinish={handleSubmitForm}
          schema={authLoginSchema}
          initialValues={initAuthLoginValues}
        >
          <FormField label="Email" name="email" className="mb-5!">
            <InputField
              placeholder="Nhập email"
              prefix={<UserOutlined className="text-gray-400" />}
              size="large"
            />
          </FormField>

          <FormField label="Mật khẩu" name="password">
            <InputPasswordField
              placeholder="Nhập mật khẩu"
              prefix={<LockOutlined className="text-gray-400" />}
              size="large"
            />
          </FormField>

          <FormAction className="mt-8">
            <AppButton type="primary" htmlType="submit" block size="large">
              Đăng nhập
            </AppButton>
          </FormAction>
        </AppForm>
      </div>
    </div>
  );
};

export default LoginScreen;
