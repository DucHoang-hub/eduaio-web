export const AuthEndpoints = {
  POST_LOGIN: '/auth/login',
  POST_REFRESH: '/auth/refresh',
  POST_LOGOUT: '/auth/logout',
  GET_BY_USER: '/users/me',
  POST_REGISTER: '/auth/register',
} as const;
