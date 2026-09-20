import { Empty, Table, type TableProps } from 'antd';
import { type ReactNode } from 'react';

import { cn } from '@/utils';

type AppTableProps<T extends object> = TableProps<T> & {
  titleTable?: ReactNode;
  header?: ReactNode;
};

const AppTable = <T extends object>({
  className,
  titleTable,
  header,
  ...appTableProps
}: AppTableProps<T>) => {
  return (
    <section
      className={cn(
        'bg-white rounded-xl border border-gray-200 shadow overflow-hidden p-4',
        className
      )}
    >
      <div className="mb-4 text-title-box text-base">
        {header ?? titleTable}
      </div>

      <Table<T>
        locale={{
          emptyText: (
            <Empty
              image={Empty.PRESENTED_IMAGE_SIMPLE}
              description="Không tìm thấy kết quả phù hợp"
            />
          ),
        }}
        {...appTableProps}
      />
    </section>
  );
};

export default AppTable;
