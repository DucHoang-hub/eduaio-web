import './AppHeader.css';

import {
  AppstoreOutlined,
  BellOutlined,
  LogoutOutlined,
  NotificationOutlined,
  QuestionCircleOutlined,
  SlidersOutlined,
  UserOutlined,
} from '@ant-design/icons';
import { Avatar, Dropdown, type MenuProps, Tag, Tooltip } from 'antd';
import debounce from 'lodash.debounce';
import { useNavigate } from 'react-router';

import AppButton from '@/components/AppButton/AppButton';
import AppTag from '@/components/AppTag/AppTag';
import { TIME_DELAY } from '@/constants/app.constants';
import { usePostAuthLogout } from '@/features/auth/services/auth.services';
import { useAuthStore } from '@/features/auth/stores/auth.store';
import { WORKSPACE_MODE } from '@/features/workspace/constants/workspace.constants';
import { useWorkspaceStore } from '@/features/workspace/stores/workspace.store';
import { cn } from '@/utils';

import { getRoleLabel } from './AppHeader.helpers';

type AppHeaderProps = {
  collapsed?: boolean;
  hasSidebar?: boolean;
  showWorkspaceControls?: boolean;
  onOpenQuickNotify?: () => void;
  onOpenOnboarding?: () => void;
};

const AppHeader = ({
  collapsed = false,
  hasSidebar = true,
  showWorkspaceControls = hasSidebar,
  onOpenQuickNotify,
  onOpenOnboarding,
}: AppHeaderProps) => {
  const navigate = useNavigate();
  const { logout, user, role } = useAuthStore();
  const { mutate: postAuthLogout } = usePostAuthLogout();

  const { mode, activeBoardId, boards, openOnboardingModal } =
    useWorkspaceStore();

  const handleLogout = debounce(() => {
    postAuthLogout(undefined, { onSettled: () => logout() });
  }, TIME_DELAY);

  const handleOpenOnboarding = () => {
    if (onOpenOnboarding) {
      onOpenOnboarding();
      return;
    }
    openOnboardingModal();
  };

  const roleInfo = getRoleLabel(role);
  const currentBoard = boards.find(board => board.id === activeBoardId);
  const isEduMode = mode === WORKSPACE_MODE.EDU;

  const items: MenuProps['items'] = [
    {
      key: 'profile',
      label: (
        <div className="flex cursor-pointer items-center gap-3">
          <UserOutlined />
          Thông tin cá nhân
        </div>
      ),
    },
    {
      key: 'personalize',
      onClick: handleOpenOnboarding,
      label: (
        <div className="flex cursor-pointer items-center gap-3">
          <SlidersOutlined />
          Cá nhân hóa không gian
        </div>
      ),
    },
    {
      type: 'divider',
    },
    {
      key: 'logout',
      onClick: handleLogout,
      label: (
        <div className="flex cursor-pointer items-center gap-3 text-red-600">
          <LogoutOutlined />
          Đăng xuất
        </div>
      ),
    },
  ];

  return (
    <header
      className={cn(
        'app-header fixed top-0 right-0 z-50 flex h-16 items-center justify-between border-b border-gray-100 bg-white/95 px-6 transition-all duration-300',
        hasSidebar ? (collapsed ? 'left-20.5' : 'left-62.5') : 'left-0'
      )}
    >
      <section className="flex min-w-0 items-center gap-2.5">
        <span className="truncate text-lg font-bold text-slate-800">
          EduAio Management
        </span>
        {role && (
          <Tag color={roleInfo.color} className="font-medium">
            {roleInfo.label}
          </Tag>
        )}
        {showWorkspaceControls && currentBoard && (
          <AppTag
            size="small"
            color="blue"
            icon={<AppstoreOutlined />}
            className="app-header__board-badge hidden truncate lg:inline-flex"
          >
            <span className="truncate">{currentBoard.boardName}</span>
          </AppTag>
        )}
      </section>

      <section className="flex items-center justify-end gap-4 pr-2">
        {showWorkspaceControls && isEduMode && onOpenQuickNotify && (
          <div className="hidden items-center sm:flex">
            <Tooltip title="Gửi thông báo nhanh cho phụ huynh / học sinh">
              <AppButton
                type="primary"
                ghost
                size="small"
                icon={<NotificationOutlined />}
                onClick={onOpenQuickNotify}
              >
                <span className="hidden xl:inline">Thông báo nhanh</span>
              </AppButton>
            </Tooltip>
          </div>
        )}

        <QuestionCircleOutlined
          className="cursor-pointer transition-opacity hover:opacity-75"
          style={{ fontSize: '20px' }}
          onClick={() => navigate('/question')}
        />
        <BellOutlined
          className="cursor-pointer transition-opacity hover:opacity-75"
          style={{ fontSize: '20px' }}
          onClick={() => navigate('/notify')}
        />
        <Dropdown menu={{ items }} placement="bottomLeft" trigger={['click']}>
          <div className="flex cursor-pointer items-center gap-2.5 select-none">
            <Avatar style={{ backgroundColor: '#1890ff' }}>
              {(user?.fullName || user?.username || 'U')[0]?.toUpperCase()}
            </Avatar>
            <span className="hidden text-sm font-medium text-slate-700 md:inline">
              {user?.fullName || user?.username || 'Người dùng'}
            </span>
          </div>
        </Dropdown>
      </section>
    </header>
  );
};

export default AppHeader;
