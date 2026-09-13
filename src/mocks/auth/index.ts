import type MockAdapter from 'axios-mock-adapter';

import { AuthEndpoints } from '@/features/auth';

import loginResponse from './login.json';

export const registerAuthMock = (mock: MockAdapter) => {
  mock.onPost(AuthEndpoints.POST_LOGIN).reply(config => {
    const data = JSON.parse(config.data);
    const account = (
      data.email ||
      data.username ||
      data.account ||
      ''
    ).toLowerCase();
    const password = data.password;

    if (password === '123456') {
      if (account === 'admin' || account === 'admin@test.com') {
        return [
          200,
          {
            ...loginResponse,
            data: {
              ...loginResponse.data,
              user: {
                id: 1,
                username: 'admin',
                email: 'admin@test.com',
                fullName: 'Quản trị viên',
                role: 'ADMIN',
                roles: [{ id: 1, code: 'ADMIN', name: 'Quản trị viên' }],
                isAdmin: true,
              },
            },
          },
        ];
      }

      if (account === 'teacher' || account === 'teacher@test.com') {
        return [
          200,
          {
            ...loginResponse,
            data: {
              ...loginResponse.data,
              user: {
                id: 2,
                username: 'teacher',
                email: 'teacher@test.com',
                fullName: 'Giáo viên Nguyễn Văn A',
                role: 'TEACHER',
                roles: [{ id: 2, code: 'TEACHER', name: 'Giảng viên' }],
                isAdmin: false,
              },
            },
          },
        ];
      }

      if (account === 'student' || account === 'student@test.com') {
        return [
          200,
          {
            ...loginResponse,
            data: {
              ...loginResponse.data,
              user: {
                id: 3,
                username: 'student',
                email: 'student@test.com',
                fullName: 'Sinh viên Trần Thị B',
                role: 'STUDENT',
                roles: [{ id: 3, code: 'STUDENT', name: 'Sinh viên' }],
                isAdmin: false,
              },
            },
          },
        ];
      }
    }

    return [
      401,
      {
        code: 'INVALID_ACCOUNT',
        message: 'Sai tài khoản hoặc mật khẩu',
      },
    ];
  });

  mock.onGet(AuthEndpoints.GET_BY_USER).reply(200, {
    code: 'SUCCESS',
    data: {
      id: 1,
      username: 'user',
      email: 'user@test.com',
      role: 'ADMIN',
    },
  });
};
