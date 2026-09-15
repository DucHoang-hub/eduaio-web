import {
  AuditOutlined,
  BookOutlined,
  DesktopOutlined,
  FileTextOutlined,
  MessageOutlined,
  UsergroupAddOutlined,
} from '@ant-design/icons';
import type { MenuProps } from 'antd';
import { Link } from 'react-router';

import { TeacherPaths } from '@/features/teachers/constants';

type MenuItem = Required<MenuProps>['items'][number];

export const MENU_APP: MenuItem[] = [
  {
    key: TeacherPaths.HOME,
    icon: <DesktopOutlined />,
    label: <Link to={TeacherPaths.HOME}>Trang chủ</Link>,
  },
  {
    key: TeacherPaths.CLASS,
    icon: <BookOutlined />,
    label: <Link to={TeacherPaths.CLASS}>Lớp học</Link>,
  },
  {
    key: TeacherPaths.MATERIAL,
    icon: <FileTextOutlined />,
    label: <Link to={TeacherPaths.MATERIAL}>Tài liệu & Bài tập</Link>,
  },
  {
    key: TeacherPaths.STUDENT,
    icon: <UsergroupAddOutlined />,
    label: <Link to={TeacherPaths.STUDENT}>Học sinh</Link>,
  },
  {
    key: TeacherPaths.CHATBOT,
    icon: <MessageOutlined />,
    label: <Link to={TeacherPaths.CHATBOT}>Trợ lý AI / Chatbot</Link>,
  },
  {
    key: TeacherPaths.ACTIVITY,
    icon: <AuditOutlined />,
    label: <Link to={TeacherPaths.ACTIVITY}>Nhật ký hoạt động</Link>,
  },
];
