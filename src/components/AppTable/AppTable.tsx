import { Table, type TableProps } from 'antd';
import { type FC, type ReactNode } from 'react';

import { cn } from '@/utils';

type AppTableProps = TableProps & {
  titleTable?: ReactNode;
  header?: ReactNode;
};

const AppTable: FC<AppTableProps> = ({
  className,
  titleTable,
  header,
  ...appTableProps
}) => {
  return (
    <section
      className={cn(
        'bg-white rounded-xl border border-gray-200 shadow overflow-hidden p-4',
        className
      )}
    >
      <div className="mb-4">{header ?? titleTable}</div>

      <Table {...appTableProps} />
    </section>
  );
};

export default AppTable;
