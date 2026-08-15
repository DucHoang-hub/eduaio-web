import type {
  ApiListResponse,
  ListResult,
  PaginationMetadata,
} from '@/types/app.types';

export const toListResult = <T>(res: ApiListResponse<T>): ListResult<T> => ({
  data: res.data.list,
  metadata: res.metadata?.page as PaginationMetadata['page'],
});

export const getTableIndex = (
  index: number,
  page: number,
  pageSize: number
) => {
  return (page - 1) * pageSize + index + 1;
};
