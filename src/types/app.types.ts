import { type UseQueryOptions } from '@tanstack/react-query';
import type { ComponentType, ReactNode } from 'react';

export type ApiResponse<T> = {
  code: string;
  message: string;
  data: T;
  metadata?: PaginationMetadata;
};

export type ApiListResponse<T> = ApiResponse<{
  list: T[];
}>;

export type PaginationMetadata = {
  page: {
    currentPage: number;
    perPage: number;
    total: number;
  };
};

export type ListResult<T> = {
  data: T[];
  metadata: PaginationMetadata['page'];
};

export type IconType =
  | string
  | ComponentType<React.SVGProps<SVGSVGElement>>
  | ComponentType<React.ImgHTMLAttributes<HTMLImageElement>>;

export type OptionType = {
  label: string | ReactNode;
  value: string;
  icon?: IconType;
  children?: ReactNode;
  description?: string;
};

export type ValueOf<T> = T[keyof T];

export type QueryHookOptions<
  TQueryFnData,
  TData = TQueryFnData,
  TError = Error,
> = Omit<UseQueryOptions<TQueryFnData, TError, TData>, 'queryKey' | 'queryFn'>;

export type ApiErrorResponse = {
  status: number;
  code: string;
  message: string;
  metadata: {
    timestamp: string;
    request_id: string;
  };
};
