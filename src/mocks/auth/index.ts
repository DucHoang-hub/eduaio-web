import type MockAdapter from 'axios-mock-adapter';

import { AuthEndpoints } from '@/features/auth';
import { decodeJwt } from '@/utils/token.utils';

const MOCK_REGISTERED_TEACHERS_KEY = 'mock_registered_teachers';

const TEACHER_PERMISSIONS = [
  'CLASS.VIEW',
  'CLASS.CREATE',
  'CLASS.EDIT',
  'MATERIAL.VIEW',
  'MATERIAL.CREATE',
  'MATERIAL.EDIT',
  'STUDENT.VIEW',
  'CHAT.VIEW',
  'ACTIVITY.VIEW',
];

const RESERVED_EMAILS = new Set([
  'admin@test.com',
  'teacher@test.com',
  'student@test.com',
]);

type MockRegisteredTeacher = {
  id: number;
  fullName: string;
  email: string;
  identifier: string;
  password: string;
  role: 'TEACHER';
  createdAt: string;
};

const getStoredTeachers = (): MockRegisteredTeacher[] => {
  try {
    const raw = localStorage.getItem(MOCK_REGISTERED_TEACHERS_KEY);
    return raw ? (JSON.parse(raw) as MockRegisteredTeacher[]) : [];
  } catch {
    return [];
  }
};

const saveStoredTeachers = (teachers: MockRegisteredTeacher[]) => {
  try {
    localStorage.setItem(
      MOCK_REGISTERED_TEACHERS_KEY,
      JSON.stringify(teachers)
    );
  } catch {
    // ignore storage quota errors
  }
};

const encodeBase64Url = (value: string): string => {
  const bytes = new TextEncoder().encode(value);
  const binary = Array.from(bytes, byte => String.fromCharCode(byte)).join('');
  return btoa(binary)
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
};

const createMockJwt = (payload: {
  id: number;
  email: string;
  username: string;
  role: string;
}): string => {
  const header = encodeBase64Url(JSON.stringify({ alg: 'none', typ: 'JWT' }));
  const body = encodeBase64Url(
    JSON.stringify({
      ...payload,
      exp: Math.floor(Date.now() / 1000) + 60 * 60 * 24,
    })
  );
  return `${header}.${body}.mock`;
};

const buildTeacherLoginPayload = (teacher: {
  id: number;
  email: string;
  username: string;
  fullName: string;
  createdAt: string | null;
}) => ({
  accessToken: createMockJwt({
    id: teacher.id,
    email: teacher.email,
    username: teacher.username,
    role: 'TEACHER',
  }),
  refreshToken: 'mock-refresh-token-teacher',
  user: {
    id: teacher.id,
    idCompany: 1,
    email: teacher.email,
    username: teacher.username,
    fullName: teacher.fullName,
    isAdmin: false,
    description: 'Teacher',
    isActive: true,
    idRoles: [2],
    roles: [{ id: 2, code: 'TEACHER', name: 'Giảng viên' }],
    createdAt: teacher.createdAt,
    updatedAt: new Date().toISOString(),
  },
  permissionCodes: TEACHER_PERMISSIONS,
});

export const registerAuthMock = (mock: MockAdapter) => {
  mock.onPost(AuthEndpoints.POST_REGISTER).reply(config => {
    const data = config.data ? JSON.parse(config.data) : {};
    const role = (data.role ?? '').trim();
    const fullName = (data.full_name ?? data.fullName ?? '').trim();
    const email = (data.email ?? '').trim().toLowerCase();
    const identifier = (
      data.identifier_code ??
      data.identifierCode ??
      data.identifier ??
      ''
    ).trim();
    const password = data.password ?? '';

    if (role !== 'TEACHER') {
      return [
        400,
        {
          code: 'ROLE_NOT_SUPPORTED',
          message: 'Hiện tại chỉ hỗ trợ đăng ký tài khoản Giảng viên',
        },
      ];
    }

    if (!fullName || !email || !identifier || !password) {
      return [
        400,
        {
          code: 'INVALID_DATA',
          message: 'Vui lòng điền đầy đủ thông tin đăng ký',
        },
      ];
    }

    const teachers = getStoredTeachers();
    if (
      RESERVED_EMAILS.has(email) ||
      teachers.some(t => t.email.toLowerCase() === email)
    ) {
      return [
        409,
        {
          code: 'EMAIL_EXISTS',
          message: 'Email đã được đăng ký',
        },
      ];
    }

    const newTeacher: MockRegisteredTeacher = {
      id: Date.now(),
      fullName,
      email,
      identifier,
      password,
      role: 'TEACHER',
      createdAt: new Date().toISOString(),
    };

    saveStoredTeachers([...teachers, newTeacher]);

    return [
      200,
      {
        id: newTeacher.id,
        fullName: newTeacher.fullName,
        email: newTeacher.email,
        identifier: newTeacher.identifier,
        phone: '',
        role: newTeacher.role,
      },
    ];
  });

  mock.onPost(AuthEndpoints.POST_LOGIN).reply(config => {
    const data = JSON.parse(config.data);
    const account = (
      data.email ||
      data.username ||
      data.account ||
      ''
    ).toLowerCase();
    const password = data.password;

    const registeredTeacher = getStoredTeachers().find(
      t => t.email.toLowerCase() === account && t.password === password
    );
    if (registeredTeacher) {
      return [
        200,
        buildTeacherLoginPayload({
          id: registeredTeacher.id,
          email: registeredTeacher.email,
          username: registeredTeacher.email,
          fullName: registeredTeacher.fullName,
          createdAt: registeredTeacher.createdAt,
        }),
      ];
    }

    if (password === '123456') {
      if (account === 'admin' || account === 'admin@test.com') {
        return [
          200,
          {
            accessToken: createMockJwt({
              id: 1,
              email: 'admin@test.com',
              username: 'admin',
              role: 'ADMIN',
            }),
            refreshToken: 'mock-refresh-token-admin',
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
          buildTeacherLoginPayload({
            id: 2,
            email: 'teacher@test.com',
            username: 'teacher',
            fullName: 'Giáo viên Nguyễn Văn A',
            createdAt: null,
          }),
        ];
      }

      if (account === 'student' || account === 'student@test.com') {
        return [
          200,
          {
            accessToken: createMockJwt({
              id: 3,
              email: 'student@test.com',
              username: 'student',
              role: 'STUDENT',
            }),
            refreshToken: 'mock-refresh-token-student',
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

  mock.onPost(AuthEndpoints.POST_LOGOUT).reply(200, {
    message: 'Logged out successfully',
  });

  mock.onGet(AuthEndpoints.GET_BY_USER).reply(config => {
    const authHeader = String(config.headers?.Authorization ?? '');
    const token = authHeader.replace(/^Bearer\s+/i, '').trim();
    const decoded = token
      ? decodeJwt<{
          id?: number;
          username?: string;
          email?: string;
          role?: string;
        }>(token)
      : null;

    return [
      200,
      {
        code: 'SUCCESS',
        data: {
          id: decoded?.id ?? 1,
          username: decoded?.username ?? 'user',
          email: decoded?.email ?? 'user@test.com',
          role: decoded?.role ?? 'ADMIN',
        },
      },
    ];
  });
};
