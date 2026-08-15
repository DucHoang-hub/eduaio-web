import { DoubleLeftOutlined, DoubleRightOutlined } from '@ant-design/icons';
import { Menu } from 'antd';
import { type FC, memo } from 'react';
import { useLocation } from 'react-router';

import { MENU_APP } from '@/constants/menu.constants';
import { cn } from '@/utils';

type AppSidebarMenuProps = {
  collapsed: boolean;
  onToggleCollapse: () => void;
};

const AppSidebarMenu: FC<AppSidebarMenuProps> = ({
  collapsed,
  onToggleCollapse,
}) => {
  const { pathname } = useLocation();

  return (
    <aside
      className={cn(
        'fixed h-screen border-r border-gray-200 bg-white transition-all duration-300 overflow-hidden z-20',
        collapsed ? 'w-20.5' : 'w-62.5'
      )}
    >
      <div
        className="flex cursor-pointer justify-end p-3"
        onClick={onToggleCollapse}
      >
        {collapsed ? <DoubleRightOutlined /> : <DoubleLeftOutlined />}
      </div>

      <Menu
        mode="inline"
        items={MENU_APP}
        selectedKeys={[pathname]}
        inlineCollapsed={collapsed}
        className="border-none!"
      />
    </aside>
  );
};

export default memo(AppSidebarMenu);
