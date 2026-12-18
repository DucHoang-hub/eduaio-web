import { TeacherPaths } from '@/features/teachers/constants';
import type { OptionType } from '@/types/app.types';

import type { Board, WorkspaceRoleTemplate } from '../types/workspace.types';
import { WorkspacePaths } from './workspace.paths';

export const WORKSPACE_MODE = {
  CLEAN: 'CLEAN',
  EDU: 'EDU',
} as const;

export const WORKSPACE_PURPOSE = {
  TEACHER: 'TEACHER',
  STUDENT: 'STUDENT',
  PARENT: 'PARENT',
  GENERAL: 'GENERAL',
} as const;

export const WORKSPACE_STORAGE_KEY = 'eduaio_workspace_storage';

export const NOTIFY_RECIPIENT_OPTIONS: OptionType[] = [
  {
    label: 'Phụ huynh',
    value: 'PARENTS',
  },
  {
    label: 'Học sinh',
    value: 'STUDENTS',
  },
  {
    label: 'Phụ huynh & Học sinh',
    value: 'ALL',
  },
];

export const NOTIFY_CHANNEL_OPTIONS: OptionType[] = [
  {
    label: 'Zalo OA',
    value: 'ZALO',
  },
  {
    label: 'Email',
    value: 'EMAIL',
  },
  {
    label: 'SMS',
    value: 'SMS',
  },
];

export const WORKSPACE_ROLE_TEMPLATES: WorkspaceRoleTemplate[] = [
  {
    purpose: WORKSPACE_PURPOSE.TEACHER,
    title: 'Giáo viên / Giảng viên',
    subtitle: 'Quản lý lớp học, lịch giảng dạy, giáo án và kết nối phụ huynh.',
    badgeText: 'Chế độ Edu',
    badgeColor: 'blue',
    defaultMode: WORKSPACE_MODE.EDU,
    defaultPath: TeacherPaths.HOME,
    highlights: [
      'Quản lý lớp học & danh sách học viên',
      'Theo dõi tiến độ môn học & bảng điểm',
      'Tài liệu, giáo án & thông báo nhanh phụ huynh',
    ],
  },
  {
    purpose: WORKSPACE_PURPOSE.STUDENT,
    title: 'Học sinh / Sinh viên',
    subtitle: 'Theo dõi lịch học, bài tập về nhà và hỏi đáp cùng trợ lý AI.',
    badgeText: 'Chế độ Edu',
    badgeColor: 'green',
    defaultMode: WORKSPACE_MODE.EDU,
    defaultPath: WorkspacePaths.BOARD,
    highlights: [
      'Theo dõi lịch học & bài tập về nhà',
      'Truy cập tài liệu lớp học tập trung',
      'Hỏi đáp bài tập cùng Trợ lý AI',
    ],
  },
  {
    purpose: WORKSPACE_PURPOSE.PARENT,
    title: 'Phụ huynh',
    subtitle:
      'Đồng hành cùng con qua chuyên cần, điểm số và lịch học mỗi ngày.',
    badgeText: 'Chế độ Edu',
    badgeColor: 'purple',
    defaultMode: WORKSPACE_MODE.EDU,
    defaultPath: WorkspacePaths.BOARD,
    highlights: [
      'Cập nhật chuyên cần & điểm số của con',
      'Nhận lịch học & thông báo nghỉ dạy tức thì',
      'Theo dõi báo cáo học phí theo tháng',
    ],
  },
  {
    purpose: WORKSPACE_PURPOSE.GENERAL,
    title: 'Người dùng phổ thông',
    subtitle: 'Không gian tối giản cho kế hoạch, công việc và lịch trình.',
    badgeText: 'Chế độ Clean',
    badgeColor: 'cyan',
    defaultMode: WORKSPACE_MODE.CLEAN,
    defaultPath: WorkspacePaths.BOARD,
    highlights: [
      'Giao diện tối giản, tập trung tối đa',
      'Bảng Kanban cơ bản quản lý đầu việc',
      'Lịch trình gọn gàng, dễ theo dõi',
    ],
  },
];

export const DEFAULT_WORKSPACE_BOARDS: Board[] = [
  {
    id: 'board-main-1',
    boardName: 'Không gian làm việc chính',
    ownerId: 'local-user',
    description: 'Quản lý đầu việc, mục tiêu và lịch trình hàng ngày.',
  },
  {
    id: 'board-plan-2',
    boardName: 'Kế hoạch giảng dạy & công việc',
    ownerId: 'local-user',
    description: 'Lưu nhanh công việc phát sinh và kế hoạch trong tuần.',
  },
];
