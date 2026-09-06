import { DownOutlined, UpOutlined } from '@ant-design/icons';
import { Collapse, type CollapseProps } from 'antd';
import { type FC } from 'react';

type AppCollapseProps = CollapseProps & {};

const AppCollapse: FC<AppCollapseProps> = ({ ...appCollapseProps }) => {
  return (
    <Collapse
      {...appCollapseProps}
      expandIcon={value => (
        <div className="flex items-center gap-2">
          {value.isActive ? <UpOutlined /> : <DownOutlined />}
        </div>
      )}
      expandIconPlacement="end"
    />
  );
};

export default AppCollapse;
