import { DesktopOutlined } from '@ant-design/icons';
import type { MenuProps } from 'antd';
import { Link } from 'react-router';

import { TeacherPaths } from '@/features/teachers';

type MenuItem = Required<MenuProps>['items'][number];

export const MENU_APP: MenuItem[] = [
  {
    key: TeacherPaths.HOME,
    icon: <DesktopOutlined />,
    label: <Link to={TeacherPaths.HOME}>Trang chủ</Link>,
  },
];
