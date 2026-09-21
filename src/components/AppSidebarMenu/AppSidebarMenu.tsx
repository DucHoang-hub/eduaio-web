import { DoubleLeftOutlined, DoubleRightOutlined } from '@ant-design/icons';
import type { MenuProps } from 'antd';
import { Menu } from 'antd';
import { type FC, memo } from 'react';
import { useLocation } from 'react-router';

import LogoEdu from '@/assets/svgs/logo-eduaio.svg?react';
import { MENU_APP } from '@/constants/menu.constants';
import { cn } from '@/utils';

import AppButton from '../AppButton/AppButton';

type AppSidebarMenuProps = {
  collapsed: boolean;
  onToggleCollapse: () => void;
  menu?: MenuProps['items'];
};

const AppSidebarMenu: FC<AppSidebarMenuProps> = ({
  collapsed,
  onToggleCollapse,
  menu,
}) => {
  const { pathname } = useLocation();

  return (
    <aside
      className={cn(
        'fixed top-0 h-screen border-r border-gray-400 bg-[#DCDCDC] transition-all duration-300 overflow-hidden z-60',
        collapsed ? 'w-20.5' : 'w-56'
      )}
    >
      {!collapsed && (
        <div className="flex h-26 items-center justify-center border-gray-400 px-3">
          <LogoEdu height={140} width={158} />
        </div>
      )}

      <div className="relative z-10 flex justify-end p-2">
        <AppButton
          type="text"
          icon={collapsed ? <DoubleRightOutlined /> : <DoubleLeftOutlined />}
          onClick={onToggleCollapse}
          className="flex items-center justify-center"
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        />
      </div>

      <Menu
        mode="inline"
        items={menu ?? MENU_APP}
        selectedKeys={[pathname]}
        inlineCollapsed={collapsed}
        className="border-none! bg-[#DCDCDC]!"
      />
    </aside>
  );
};

export default memo(AppSidebarMenu);
