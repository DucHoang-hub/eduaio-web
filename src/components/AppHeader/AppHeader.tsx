import {
  BellOutlined,
  LogoutOutlined,
  QuestionCircleOutlined,
  UserOutlined,
} from '@ant-design/icons';
import { Avatar, Dropdown, type MenuProps, Tag } from 'antd';
import debounce from 'lodash.debounce';
import { useNavigate } from 'react-router';

import { TIME_DELAY } from '@/constants/app.constants';
import { usePostAuthLogout } from '@/features/auth/services/auth.services';
import { useAuthStore } from '@/features/auth/stores/auth.store';
import { cn } from '@/utils';

type AppHeaderProps = {
  collapsed?: boolean;
  hasSidebar?: boolean;
};

const getRoleLabel = (role: string | null) => {
  switch (role) {
    case 'ADMIN':
      return { label: 'Quản trị viên', color: 'red' };
    case 'TEACHER':
      return { label: 'Giáo viên', color: 'blue' };
    case 'STUDENT':
      return { label: 'Học viên', color: 'green' };
    default:
      return { label: role || 'Người dùng', color: 'default' };
  }
};

const AppHeader = ({
  collapsed = false,
  hasSidebar = true,
}: AppHeaderProps) => {
  const navigate = useNavigate();
  const { logout, user, role } = useAuthStore();
  const { mutate: postAuthLogout } = usePostAuthLogout();

  const handleLogout = debounce(() => {
    postAuthLogout(undefined, { onSettled: () => logout() });
  }, TIME_DELAY);

  const roleInfo = getRoleLabel(role);

  const items: MenuProps['items'] = [
    {
      key: '1',
      label: (
        <div className="cursor-pointer flex items-center gap-3">
          <UserOutlined />
          Thông tin cá nhân
        </div>
      ),
    },
    {
      key: '2',
      label: (
        <div
          className="cursor-pointer flex items-center gap-3"
          onClick={handleLogout}
        >
          <LogoutOutlined />
          Đăng xuất
        </div>
      ),
    },
  ];

  return (
    <header
      className={cn(
        'fixed top-0 right-0 z-50 flex h-16 items-center justify-between border-b border-gray-100 bg-white px-6 transition-all duration-300',
        hasSidebar ? (collapsed ? 'left-20.5' : 'left-62.5') : 'left-0'
      )}
    >
      <section className="flex items-center gap-3">
        <span className="font-bold text-lg text-slate-800">
          EduAio Management
        </span>
        {role && (
          <Tag color={roleInfo.color} className="font-medium">
            {roleInfo.label}
          </Tag>
        )}
      </section>

      <section className="flex items-center gap-6 justify-end pr-2">
        <QuestionCircleOutlined
          className="cursor-pointer hover:opacity-75 transition-opacity"
          style={{ fontSize: '20px' }}
          onClick={() => navigate('/question')}
        />
        <BellOutlined
          className="cursor-pointer hover:opacity-75 transition-opacity"
          style={{ fontSize: '20px' }}
          onClick={() => navigate('/notify')}
        />
        <Dropdown menu={{ items }} placement="bottomLeft" trigger={['click']}>
          <div className="flex items-center gap-3 cursor-pointer select-none">
            <Avatar style={{ backgroundColor: '#1890ff' }}>
              {(user?.fullName || user?.username || 'U')[0]?.toUpperCase()}
            </Avatar>
            <span className="font-medium text-sm text-slate-700">
              {user?.fullName || user?.username || 'Người dùng'}
            </span>
          </div>
        </Dropdown>
      </section>
    </header>
  );
};

export default AppHeader;
