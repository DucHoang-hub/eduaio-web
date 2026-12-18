import './AppSidebarMenu.css';

import { DoubleLeftOutlined, DoubleRightOutlined } from '@ant-design/icons';
import type { MenuProps } from 'antd';
import { Menu } from 'antd';
import { type FC, memo, type ReactNode } from 'react';
import { useLocation } from 'react-router';

import LogoEdu from '@/assets/svgs/logo-eduaio.svg?react';
import {
  getDefaultOpenKeysByPathname,
  MENU_APP,
} from '@/constants/menu.constants';
import { WORKSPACE_MODE } from '@/features/workspace/constants/workspace.constants';
import type { WorkspaceMode } from '@/features/workspace/types/workspace.types';
import { cn } from '@/utils';

import AppButton from '../AppButton/AppButton';

type AppSidebarMenuProps = {
  collapsed: boolean;
  onToggleCollapse: () => void;
  menu?: MenuProps['items'];
  workspaceMode?: WorkspaceMode;
  topContent?: ReactNode;
  footerContent?: ReactNode;
};

const AppSidebarMenu: FC<AppSidebarMenuProps> = ({
  collapsed,
  onToggleCollapse,
  menu,
  workspaceMode = WORKSPACE_MODE.EDU,
  topContent,
  footerContent,
}) => {
  const { pathname } = useLocation();
  const isCleanMode = workspaceMode === WORKSPACE_MODE.CLEAN;

  return (
    <aside
      className={cn(
        'app-sidebar-menu fixed top-0 left-0 z-60 h-screen overflow-hidden',
        isCleanMode ? 'app-sidebar-menu--clean' : 'app-sidebar-menu--edu',
        collapsed ? 'w-20.5' : 'w-62.5'
      )}
    >
      <div
        className={cn(
          'flex h-16 shrink-0 items-center px-3',
          collapsed ? 'justify-center' : 'justify-between'
        )}
      >
        {!collapsed && (
          <div className="flex items-center overflow-hidden pl-1">
            <LogoEdu height={56} width={132} />
          </div>
        )}

        <AppButton
          type="text"
          icon={collapsed ? <DoubleRightOutlined /> : <DoubleLeftOutlined />}
          onClick={onToggleCollapse}
          className="flex items-center justify-center"
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        />
      </div>

      {topContent && <div className="shrink-0">{topContent}</div>}

      <div className="app-sidebar-menu__nav">
        <Menu
          mode="inline"
          items={menu ?? MENU_APP}
          selectedKeys={[pathname]}
          defaultOpenKeys={getDefaultOpenKeysByPathname(pathname)}
          inlineCollapsed={collapsed}
          className="app-sidebar-menu__antd-menu"
        />
      </div>

      {footerContent && (
        <div className="shrink-0 border-t border-slate-200/80 p-3">
          {footerContent}
        </div>
      )}
    </aside>
  );
};

export default memo(AppSidebarMenu);
