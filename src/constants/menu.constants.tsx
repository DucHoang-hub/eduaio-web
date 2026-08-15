import {
  BookOutlined,
  DesktopOutlined,
  UserSwitchOutlined,
} from '@ant-design/icons';
import type { MenuProps } from 'antd';
import { Link } from 'react-router';

import { HomePaths } from '@/features/home';
import { MemberPaths } from '@/features/member/constants/member.paths';

type MenuItem = Required<MenuProps>['items'][number];

export const MENU_APP: MenuItem[] = [
  {
    key: HomePaths.HOME,
    icon: <DesktopOutlined />,
    label: <Link to={HomePaths.HOME}>Trang chủ</Link>,
  },
  {
    key: '/test',
    label: 'Vận hành chương trình',
    icon: <BookOutlined />,
    children: [
      {
        key: MemberPaths.MEMBER,
        icon: <UserSwitchOutlined />,
        label: <Link to={MemberPaths.MEMBER}>Hội viên</Link>,
      },
    ],
  },
];
