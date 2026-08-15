import { LogoutOutlined, UserOutlined } from '@ant-design/icons';
import { Avatar, Dropdown, type MenuProps } from 'antd';
import debounce from 'lodash.debounce';

import LogoEdu from '@/assets/svg/logo-eduaio.svg?react';
import { TIME_DELAY } from '@/constants/app.constants';
import { useAuthStore, usePostAuthLogout } from '@/features/auth';

const AppHeader = () => {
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
    <header className="border-b border-gray-100 px-3 fixed top-0 left-0 right-0 z-50 bg-white flex items-center justify-between h-16">
      <section className="flex items-center gap-3">
        <LogoEdu height={150} width={158} />
        <span className="uppercase font-semibold">EduAio management</span>
      </section>

      <section>
        <Dropdown menu={{ items }} placement="bottomLeft" trigger={['click']}>
          <div className="flex items-center gap-10 cursor-pointer">
            <Avatar />
            <span className="cursor-pointer">{user?.fullName}</span>
          </div>
        </Dropdown>
      </section>
    </header>
  );
};

export default AppHeader;
