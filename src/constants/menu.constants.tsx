import {
  AuditOutlined,
  BookOutlined,
  DesktopOutlined,
  FileTextOutlined,
  MessageOutlined,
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
    key: '/class',
    icon: <BookOutlined />,
    label: 'Lớp học',
    children: [
      {
        key: TeacherPaths.CLASS,
        label: <Link to={TeacherPaths.CLASS}>Thông tin lớp học</Link>,
      },
      {
        key: TeacherPaths.LIST_STUDENT_CLASS,
        label: (
          <Link to={TeacherPaths.LIST_STUDENT_CLASS}>Danh sách học sinh</Link>
        ),
      },
    ],
  },
  {
    key: TeacherPaths.MATERIAL,
    icon: <FileTextOutlined />,
    label: <Link to={TeacherPaths.MATERIAL}>Tài liệu & Bài tập</Link>,
  },

  {
    key: TeacherPaths.CHATBOT,
    icon: <MessageOutlined />,
    label: <Link to={TeacherPaths.CHATBOT}>Trợ lý AI / Chatbot</Link>,
  },
  {
    key: TeacherPaths.GRADE,
    icon: <AuditOutlined />,
    label: <Link to={TeacherPaths.GRADE}>Theo dõi điểm</Link>,
  },
];
