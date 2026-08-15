import { type FC, type ReactNode } from 'react';

import AppTag from '../AppTag/AppTag';

type AppHeaderTableProps = {
  title: ReactNode;
  resultSearch?: ReactNode;
  extra?: ReactNode;
};

const AppHeaderTable: FC<AppHeaderTableProps> = ({
  title,
  resultSearch,
  extra,
}) => {
  return (
    <div className="flex items-center justify-between gap-3">
      <div className="flex items-center gap-3">
        {title}
        <AppTag color="blue" shape="round" variant="outlined">
          {resultSearch}
        </AppTag>
      </div>

      {extra}
    </div>
  );
};

export default AppHeaderTable;
