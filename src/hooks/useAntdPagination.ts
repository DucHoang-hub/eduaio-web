import type { TablePaginationConfig } from 'antd';
import { useMemo } from 'react';

import type { PaginationMetadata } from '@/types/app.types';

type UseAntdPaginationParams = {
  metadata: PaginationMetadata['page'] | undefined;
  onPageChange: (page: number, pageSize: number) => void;
  showSizeChanger?: boolean;
  pageSizeOptions?: string[];
};

export const useAntdPagination = ({
  metadata,
  onPageChange,
  showSizeChanger = true,
  pageSizeOptions = ['20', '50', '100'],
}: UseAntdPaginationParams): TablePaginationConfig | false => {
  return useMemo(() => {
    if (!metadata) return false;

    return {
      current: metadata.currentPage,
      pageSize: metadata.perPage,
      total: metadata.total,
      showSizeChanger,
      pageSizeOptions,
      showTotal: (total: number) => `Tổng ${total} bản ghi`,
      onChange: onPageChange,
    };
  }, [metadata, onPageChange, showSizeChanger, pageSizeOptions]);
};
