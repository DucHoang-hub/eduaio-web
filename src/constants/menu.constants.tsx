import {
  AppstoreOutlined,
  AuditOutlined,
  BookOutlined,
  CalendarOutlined,
  DesktopOutlined,
  FileDoneOutlined,
  FileTextOutlined,
  HistoryOutlined,
  MessageOutlined,
  ProjectOutlined,
} from '@ant-design/icons';
import type { MenuProps } from 'antd';
import { Link } from 'react-router';

import { MonthlyReportPaths } from '@/features/monthly-report/constants/monthlyReport.paths';
import { ActivityPaths as ParentActivityPaths } from '@/features/parents/constants';
import { ActivityPaths as StudentActivityPaths } from '@/features/students/constants';
import { TeacherPaths } from '@/features/teachers/constants';
import { WORKSPACE_MODE } from '@/features/workspace/constants/workspace.constants';
import { WorkspacePaths } from '@/features/workspace/constants/workspace.paths';
import type { WorkspaceMode } from '@/features/workspace/types/workspace.types';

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
  {
    key: MonthlyReportPaths.TEACHER_REPORT,
    icon: <FileDoneOutlined />,
    label: (
      <Link to={MonthlyReportPaths.TEACHER_REPORT}>Báo cáo cuối tháng</Link>
    ),
  },
];

export const MENU_WORKSPACE_CLEAN: MenuItem[] = [
  {
    key: WorkspacePaths.BOARD,
    icon: <ProjectOutlined />,
    label: <Link to={WorkspacePaths.BOARD}>Kanban cơ bản</Link>,
  },
  {
    key: WorkspacePaths.CALENDAR,
    icon: <CalendarOutlined />,
    label: <Link to={WorkspacePaths.CALENDAR}>Lịch trình</Link>,
  },
];

export const MENU_WORKSPACE_EDU: MenuItem[] = [
  {
    key: TeacherPaths.HOME,
    icon: <DesktopOutlined />,
    label: <Link to={TeacherPaths.HOME}>Trang chủ</Link>,
  },
  {
    key: '/workspace',
    icon: <AppstoreOutlined />,
    label: 'Công việc & Lịch',
    children: [
      {
        key: WorkspacePaths.BOARD,
        label: <Link to={WorkspacePaths.BOARD}>Bảng Kanban</Link>,
      },
      {
        key: WorkspacePaths.CALENDAR,
        label: <Link to={WorkspacePaths.CALENDAR}>Lịch trình</Link>,
      },
    ],
  },
  {
    key: '/class',
    icon: <BookOutlined />,
    label: 'Quản lý lớp học',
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
    label: <Link to={TeacherPaths.MATERIAL}>Tài liệu & Giáo án</Link>,
  },
  {
    key: TeacherPaths.GRADE,
    icon: <AuditOutlined />,
    label: <Link to={TeacherPaths.GRADE}>Tiến độ & Điểm số</Link>,
  },
  {
    key: MonthlyReportPaths.TEACHER_REPORT,
    icon: <FileDoneOutlined />,
    label: (
      <Link to={MonthlyReportPaths.TEACHER_REPORT}>Báo cáo cuối tháng</Link>
    ),
  },
  {
    key: TeacherPaths.CHATBOT,
    icon: <MessageOutlined />,
    label: <Link to={TeacherPaths.CHATBOT}>Trợ lý AI / Chatbot</Link>,
  },
];

export const MENU_PARENT: MenuItem[] = [
  {
    key: MonthlyReportPaths.PARENT_REPORT,
    icon: <FileDoneOutlined />,
    label: <Link to={MonthlyReportPaths.PARENT_REPORT}>Báo cáo & Học phí</Link>,
  },
  {
    key: ParentActivityPaths.ACTIVITY,
    icon: <HistoryOutlined />,
    label: <Link to={ParentActivityPaths.ACTIVITY}>Hoạt động học tập</Link>,
  },
];

export const MENU_STUDENT: MenuItem[] = [
  {
    key: StudentActivityPaths.ACTIVITY,
    icon: <HistoryOutlined />,
    label: <Link to={StudentActivityPaths.ACTIVITY}>Hoạt động học tập</Link>,
  },
  {
    key: WorkspacePaths.BOARD,
    icon: <ProjectOutlined />,
    label: <Link to={WorkspacePaths.BOARD}>Bảng Kanban</Link>,
  },
  {
    key: WorkspacePaths.CALENDAR,
    icon: <CalendarOutlined />,
    label: <Link to={WorkspacePaths.CALENDAR}>Lịch trình</Link>,
  },
];

export const getWorkspaceMenuByMode = (mode: WorkspaceMode): MenuItem[] => {
  return mode === WORKSPACE_MODE.CLEAN
    ? MENU_WORKSPACE_CLEAN
    : MENU_WORKSPACE_EDU;
};

export const getWorkspaceMenuByRoleAndMode = (
  role: string | null,
  mode: WorkspaceMode
): MenuItem[] => {
  if (role === 'PARENT') {
    return MENU_PARENT;
  }
  if (role === 'STUDENT') {
    return MENU_STUDENT;
  }
  return getWorkspaceMenuByMode(mode);
};

export const getDefaultOpenKeysByPathname = (pathname: string): string[] => {
  if (pathname.startsWith('/workspace')) {
    return ['/workspace'];
  }
  if (pathname.startsWith('/teacher/class')) {
    return ['/class'];
  }
  return ['/class'];
};
