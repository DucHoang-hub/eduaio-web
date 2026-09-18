import type { UploadFile } from 'antd';

/**
 * Payload gửi lên API tạo lớp học.
 * Field names match 1:1 với form field names trong CreateClassScreen.
 * Base API interceptor sẽ tự động convert sang snake_case.
 */
export type CreateClassPayload = {
  className: string;
  classCode: string;
  semester: string;
  academicYear: string;
  gradeLevel: string;
  room: string;
  organizationType: string;
  description: string;
  enableAiTutor: boolean;
  aiFeatures: string[];
  documents: UploadFile[];
  targetStudents: number;
  studentListFile: UploadFile[];
  classJoinCode: string;
  inviteEmails: string[];
};
