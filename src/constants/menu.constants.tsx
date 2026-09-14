/* eslint-disable react-refresh/only-export-components */
import {
  AuditOutlined,
  BarChartOutlined,
  BookOutlined,
  DesktopOutlined,
  FileTextOutlined,
  MessageOutlined,
  SafetyCertificateOutlined,
  UsergroupAddOutlined,
} from '@ant-design/icons';
import type { MenuProps } from 'antd';
import { Link } from 'react-router';

import { ActivityPaths } from '@/features/admin/activity/constants/activity.paths';
import { HomePaths } from '@/features/admin/home';
import { PermissionPaths } from '@/features/admin/permission/constants/permission.paths';
import { ReportPaths } from '@/features/admin/report/constants/report.paths';
import { UserPaths } from '@/features/admin/user/constants/user.paths';
import { ActivityPaths as TeacherActivityPaths } from '@/features/teachers/activity/constants/activity.paths';
import { ChatPaths } from '@/features/teachers/chat/constants/chat.paths';
import { ClassPaths } from '@/features/teachers/classes/constants/classes.paths';
import { HomePaths as TeacherHomePaths } from '@/features/teachers/home/constants/home.paths';
import { MaterialPaths } from '@/features/teachers/materials/constants/material.paths';
import { StudentPaths } from '@/features/teachers/students/constants/student.paths';

type MenuItem = Required<MenuProps>['items'][number];

type MenuItemWithPermissions = MenuItem & { requiredPermissions?: string[] };

export const ADMIN_MENU: MenuItemWithPermissions[] = [
  {
    key: HomePaths.HOME,
    icon: <DesktopOutlined />,
    label: <Link to={HomePaths.HOME}>Trang chủ</Link>,
    requiredPermissions: [],
  },
  {
    key: 'users',
    label: <Link to={UserPaths.USER}>Người dùng</Link>,
    icon: <UsergroupAddOutlined />,
    requiredPermissions: ['USER.VIEW'],
  },
  {
    key: PermissionPaths.PERMISSION,
    icon: <SafetyCertificateOutlined />,
    label: <Link to={PermissionPaths.PERMISSION}>Phân quyền</Link>,
    requiredPermissions: ['PERMISSION.VIEW'],
  },
  {
    key: ActivityPaths.ACTIVITY,
    icon: <AuditOutlined />,
    label: <Link to={ActivityPaths.ACTIVITY}>Nhật ký hoạt động</Link>,
    requiredPermissions: ['ACTIVITY.VIEW'],
  },
  {
    key: ReportPaths.REPORT,
    icon: <BarChartOutlined />,
    label: <Link to={ReportPaths.REPORT}>Báo cáo hệ thống</Link>,
    requiredPermissions: ['REPORT.VIEW'],
  },
];

// TEACHER MENU - Dành cho role TEACHER
export const TEACHER_MENU: MenuItemWithPermissions[] = [
  {
    key: TeacherHomePaths.HOME,
    icon: <DesktopOutlined />,
    label: <Link to={TeacherHomePaths.HOME}>Trang chủ</Link>,
    requiredPermissions: [],
  },
  {
    key: `/teacher${ClassPaths.CLASS}`,
    icon: <BookOutlined />,
    label: <Link to={`/teacher${ClassPaths.CLASS}`}>Lớp học</Link>,
    requiredPermissions: ['CLASS.VIEW'],
  },
  {
    key: `/teacher${MaterialPaths.MATERIAL}`,
    icon: <FileTextOutlined />,
    label: (
      <Link to={`/teacher${MaterialPaths.MATERIAL}`}>Tài liệu & Bài tập</Link>
    ),
    requiredPermissions: ['MATERIAL.VIEW'],
  },
  {
    key: `/teacher${StudentPaths.STUDENT}`,
    icon: <UsergroupAddOutlined />,
    label: <Link to={`/teacher${StudentPaths.STUDENT}`}>Học sinh</Link>,
    requiredPermissions: ['STUDENT.VIEW'],
  },
  {
    key: `/teacher${ChatPaths.CHAT}`,
    icon: <MessageOutlined />,
    label: <Link to={`/teacher${ChatPaths.CHAT}`}>Tin nhắn</Link>,
    requiredPermissions: ['CHAT.VIEW'],
  },
  {
    key: `/teacher${TeacherActivityPaths.ACTIVITY}`,
    icon: <AuditOutlined />,
    label: (
      <Link to={`/teacher${TeacherActivityPaths.ACTIVITY}`}>
        Nhật ký hoạt động
      </Link>
    ),
    requiredPermissions: ['ACTIVITY.VIEW'],
  },
];

// DEFAULT MENU - Fallback nếu không có role match
export const MENU_APP: MenuItemWithPermissions[] = ADMIN_MENU;
