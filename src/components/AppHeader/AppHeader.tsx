import {
  BellOutlined,
  LogoutOutlined,
  QuestionCircleOutlined,
  UserOutlined,
} from '@ant-design/icons';
import { Avatar, Dropdown, type MenuProps } from 'antd';
import debounce from 'lodash.debounce';
import { useNavigate } from 'react-router';

import { TIME_DELAY } from '@/constants/app.constants';
import { useAuthStore, usePostAuthLogout } from '@/features/auth';
import { cn } from '@/utils';

type AppHeaderProps = {
  collapsed: boolean;
};

const AppHeader = ({ collapsed }: AppHeaderProps) => {
  const navigate = useNavigate();
  const { logout, user } = useAuthStore();
  const { mutate: postAuthLogout } = usePostAuthLogout();

  const handleLogout = debounce(() => {
    postAuthLogout(undefined, { onSettled: () => logout() });
  }, TIME_DELAY);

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
          Logout
        </div>
      ),
    },
  ];

  return (
    <header
      className={cn(
        'fixed top-0 right-0 z-50 flex h-16 items-center justify-between border-b border-gray-100 bg-white px-3 transition-all duration-300',
        collapsed ? 'left-20.5' : 'left-62.5'
      )}
    >
      <section className="flex items-center gap-3">
        <span className="font-semibold">EduAio Management</span>
      </section>

      <section className="flex items-center gap-6 justify-end pr-6">
        <QuestionCircleOutlined
          className="cursor-pointer hover:opacity-75 transition-opacity"
          style={{ fontSize: '24px' }}
          onClick={() => navigate('/question')}
        />
        <BellOutlined
          className="cursor-pointer hover:opacity-75 transition-opacity"
          style={{ fontSize: '24px' }}
          onClick={() => navigate('/notify')}
        />
        <Dropdown menu={{ items }} placement="bottomLeft" trigger={['click']}>
          <div className="flex items-center gap-3 cursor-pointer">
            <Avatar />
            <span>{user?.fullName}</span>
          </div>
        </Dropdown>
      </section>
    </header>
  );
};

export default AppHeader;
