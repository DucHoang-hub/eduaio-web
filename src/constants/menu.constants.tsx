import {
  AuditOutlined,
  BarChartOutlined,
  DesktopOutlined,
  SafetyCertificateOutlined,
  UsergroupAddOutlined,
  UserSwitchOutlined,
} from '@ant-design/icons';
import type { MenuProps } from 'antd';
import { Link } from 'react-router';

import { ActivityPaths } from '@/features/admin/activity/constants/activity.paths';
import { HomePaths } from '@/features/admin/home';
import { MemberPaths } from '@/features/admin/member/constants/member.paths';
import { PermissionPaths } from '@/features/admin/permission/constants/permission.paths';
import { ReportPaths } from '@/features/admin/report/constants/report.paths';

type MenuItem = Required<MenuProps>['items'][number];

export const MENU_APP: MenuItem[] = [
  {
    key: HomePaths.HOME,
    icon: <DesktopOutlined />,
    label: <Link to={HomePaths.HOME}>Trang chủ</Link>,
  },
  {
    key: 'users',
    label: 'Người dùng',
    icon: <UsergroupAddOutlined />,
    children: [
      {
        key: MemberPaths.MEMBER,
        icon: <UserSwitchOutlined />,
        label: <Link to={MemberPaths.MEMBER}>Hội viên</Link>,
      },
    ],
  },
  {
    key: PermissionPaths.PERMISSION,
    icon: <SafetyCertificateOutlined />,
    label: <Link to={PermissionPaths.PERMISSION}>Phân quyền</Link>,
  },
  {
    key: ActivityPaths.ACTIVITY,
    icon: <AuditOutlined />,
    label: <Link to={ActivityPaths.ACTIVITY}>Nhật ký hoạt động</Link>,
  },
  {
    key: ReportPaths.REPORT,
    icon: <BarChartOutlined />,
    label: <Link to={ReportPaths.REPORT}>Báo cáo hệ thống</Link>,
  },
];
