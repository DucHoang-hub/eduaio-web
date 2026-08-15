import type MockAdapter from 'axios-mock-adapter';

import { AuthEndpoints } from '@/features/auth';

import loginResponse from './login.json';

export const registerAuthMock = (mock: MockAdapter) => {
  mock.onPost(AuthEndpoints.POST_LOGIN).reply(config => {
    const { username, password } = JSON.parse(config.data);

    if (username === 'admin' && password === '123456') {
      return [200, loginResponse];
    }
    return [
      401,
      {
        code: 'INVALID_ACCOUNT',
        message: 'Sai tài khoản hoặc mật khẩu',
      },
    ];
  });
};
