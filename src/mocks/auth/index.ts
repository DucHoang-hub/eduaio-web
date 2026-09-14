import type MockAdapter from 'axios-mock-adapter';

import { AuthEndpoints } from '@/features/auth';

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
            accessToken: 'mock-admin-token',
            user: {
              id: 1,
              idCompany: 1,
              email: 'admin@test.com',
              username: 'admin',
              fullName: 'Quản trị viên',
              isAdmin: true,
              description: 'Admin user',
              isActive: true,
              idRoles: [1],
              roles: [{ id: 1, code: 'ADMIN', name: 'Quản trị viên' }],
              createdAt: null,
              updatedAt: new Date().toISOString(),
            },
            permissionCodes: [
              'USER.VIEW',
              'USER.CREATE',
              'USER.EDIT',
              'USER.DELETE',
              'PERMISSION.VIEW',
              'PERMISSION.EDIT',
              'ACTIVITY.VIEW',
              'REPORT.VIEW',
            ],
          },
        ];
      }

      if (account === 'teacher' || account === 'teacher@test.com') {
        return [
          200,
          {
            accessToken: 'mock-teacher-token',
            user: {
              id: 2,
              idCompany: 1,
              email: 'teacher@test.com',
              username: 'teacher',
              fullName: 'Giáo viên Nguyễn Văn A',
              isAdmin: false,
              description: 'Teacher',
              isActive: true,
              idRoles: [2],
              roles: [{ id: 2, code: 'TEACHER', name: 'Giảng viên' }],
              createdAt: null,
              updatedAt: new Date().toISOString(),
            },
            permissionCodes: [
              'CLASS.VIEW',
              'CLASS.CREATE',
              'CLASS.EDIT',
              'MATERIAL.VIEW',
              'MATERIAL.CREATE',
              'MATERIAL.EDIT',
              'STUDENT.VIEW',
              'CHAT.VIEW',
              'ACTIVITY.VIEW',
            ],
          },
        ];
      }

      if (account === 'student' || account === 'student@test.com') {
        return [
          200,
          {
            accessToken: 'mock-student-token',
            user: {
              id: 3,
              idCompany: 1,
              email: 'student@test.com',
              username: 'student',
              fullName: 'Sinh viên Trần Thị B',
              isAdmin: false,
              description: 'Student',
              isActive: true,
              idRoles: [3],
              roles: [{ id: 3, code: 'STUDENT', name: 'Sinh viên' }],
              createdAt: null,
              updatedAt: new Date().toISOString(),
            },
            permissionCodes: [],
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
