import type { ApiResponse } from '@/types/app.types';

export type AuthLoginResponse = {
  accessToken: string;
  refreshToken?: string;
  tokenType?: string;
  expiresIn?: number;
  user: UserDetail;
  permissionCodes?: string[];
};

export type AuthLogoutRequest = {
  refreshToken?: string;
};

export type AuthRefreshRequest = {
  refreshToken?: string;
};

export type AuthRefreshResponse = {
  accessToken: string;
  refreshToken?: string;
  tokenType?: string;
  expiresIn?: number;
};

export type AuthRegisterRequest = {
  fullName: string;
  email: string;
  password: string;
  identifier: string;
  phone: string;
  role: string;
};

export type AuthRegisterResponse = {
  id: number;
  fullName: string;
  email: string;
  identifier: string;
  phone: string;
  role: string;
};

export type UserDetail = {
  id: number;
  idCompany: number;
  email: string;
  username: string;
  fullName: string;
  isAdmin: boolean;
  description: string;
  isActive: boolean;
  idRoles: number[];
  roles: UserRole[];
  createdAt: string | null;
  updatedAt: string;
};

export type UserRole = {
  id: number;
  code: string;
  name: string;
};

export type UserProfile = {
  userId: number;
  idCompany: number;
  companyCode: string | null;
  username: string;
  fullName: string;
  roleCodes: string[];
  permissionCodes: string[];
  menus: UserMenu[];
};

export type UserMenu = {
  menuId: number;
  parentMenuId: number | null;
  menuCode: string;
  parentMenuCode: string | null;
  name: string;
  sortOrder: number;
  permissionCodes: string[];
  children: UserMenu[];
};

export type ByUserResponse = ApiResponse<UserProfile>;
