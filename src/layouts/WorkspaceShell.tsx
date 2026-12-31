import './workspaceLayout.css';

import { NotificationOutlined } from '@ant-design/icons';
import { Tooltip } from 'antd';
import { type FC, useState } from 'react';
import { Outlet } from 'react-router';

import AppButton from '@/components/AppButton/AppButton';
import AppHeader from '@/components/AppHeader/AppHeader';
import AppSidebarMenu from '@/components/AppSidebarMenu/AppSidebarMenu';
import { getWorkspaceMenuByRoleAndMode } from '@/constants/menu.constants';
import { useAuthStore } from '@/features/auth/stores/auth.store';
import QuickNotifyModal from '@/features/workspace/components/QuickNotifyModal/QuickNotifyModal';
import WorkspaceOnboardingModal from '@/features/workspace/components/WorkspaceOnboardingModal/WorkspaceOnboardingModal';
import { WORKSPACE_MODE } from '@/features/workspace/constants/workspace.constants';
import {
  useGetBoards,
  useGetWorkspacePreferences,
} from '@/features/workspace/services/workspace.services';
import { useWorkspaceStore } from '@/features/workspace/stores/workspace.store';
import { cn } from '@/utils/cn';

type WorkspaceShellProps = {
  layoutId: string;
};

const WorkspaceShell: FC<WorkspaceShellProps> = ({ layoutId }) => {
  const [collapsed, setCollapsed] = useState<boolean>(false);
  const [quickNotifyOpen, setQuickNotifyOpen] = useState<boolean>(false);

  const isAuthenticated = useAuthStore(state => state.isAuthenticated);
  const role = useAuthStore(state => state.role);
  const {
    mode,
    hasCompletedOnboarding,
    preferencesLoaded,
    onboardingModalOpen,
    openOnboardingModal,
    closeOnboardingModal,
  } = useWorkspaceStore();

  useGetWorkspacePreferences({ enabled: isAuthenticated });
  useGetBoards(undefined, { enabled: isAuthenticated });

  const isEduMode = mode === WORKSPACE_MODE.EDU;
  const canQuickNotify = role === 'ADMIN' || role === 'TEACHER';
  const menuItems = getWorkspaceMenuByRoleAndMode(role, mode);

  const sidebarFooter =
    isEduMode && canQuickNotify ? (
      collapsed ? (
        <Tooltip placement="right" title="Gửi thông báo nhanh">
          <div className="flex justify-center">
            <AppButton
              type="primary"
              ghost
              shape="circle"
              icon={<NotificationOutlined />}
              onClick={() => setQuickNotifyOpen(true)}
              aria-label="Gửi thông báo nhanh"
            />
          </div>
        </Tooltip>
      ) : (
        <AppButton
          type="primary"
          ghost
          block
          icon={<NotificationOutlined />}
          className="workspace-sidebar-quick-notify"
          onClick={() => setQuickNotifyOpen(true)}
        >
          Gửi thông báo nhanh
        </AppButton>
      )
    ) : undefined;

  return (
    <div id={layoutId} className="min-h-screen">
      <AppHeader
        collapsed={collapsed}
        onOpenQuickNotify={
          canQuickNotify ? () => setQuickNotifyOpen(true) : undefined
        }
        onOpenOnboarding={openOnboardingModal}
      />
      <main className="mt-16 flex">
        <AppSidebarMenu
          collapsed={collapsed}
          onToggleCollapse={() => setCollapsed(current => !current)}
          menu={menuItems}
          workspaceMode={mode}
          footerContent={sidebarFooter}
        />
        <section
          className={cn(
            'min-h-[calc(100vh-4rem)] flex-1 px-6 py-4 transition-all duration-300',
            isEduMode ? 'workspace-layout--edu' : 'workspace-layout--clean',
            collapsed ? 'ml-20.5' : 'ml-62.5'
          )}
        >
          <Outlet />
        </section>
      </main>

      <WorkspaceOnboardingModal
        open={
          isAuthenticated &&
          ((preferencesLoaded && !hasCompletedOnboarding) ||
            onboardingModalOpen)
        }
        onClose={closeOnboardingModal}
      />
      {canQuickNotify && (
        <QuickNotifyModal
          open={quickNotifyOpen}
          onCancel={() => setQuickNotifyOpen(false)}
        />
      )}
    </div>
  );
};

export default WorkspaceShell;
