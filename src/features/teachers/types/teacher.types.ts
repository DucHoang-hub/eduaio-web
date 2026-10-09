import type { UploadFile } from 'antd';

import type { ApiListResponse } from '@/types/app.types';

/**
 * Payload gửi lên API tạo lớp học.
 * Field names match 1:1 với form field names trong CreateClassScreen.
 * Base API interceptor sẽ tự động convert sang snake_case.
 */

export type QueryClassYears = {
  idCompany?: number;
};

export type AcademicYear = {
  id: number;
  name: string;
  isCurrent?: boolean;
};

export type AcademicYearListResponse = AcademicYear[];
export type ClassYearListResponse = AcademicYear[];
export type ClassPeriod = AcademicYear;

export type CreateClassRequest = {
  classType?: 'SCHOOL' | 'TUTOR';
  className: string;
  classCode: string;
  semester: string;
  academicYear: string;
  gradeLevel: string;
  schoolLevel?: string;
  room?: string;
  organizationType?: string;
  teachingLocation?: string;
  teachingLocationType?: string;
  locationAddress?: string;
  description: string;
  enableAiTutor: boolean;
  aiFeatures: string[];
  documents: UploadFile[];
  targetStudents: number;
  studentListFile: UploadFile[];
  classJoinCode: string;
  inviteEmails: string[];
};

export type CreateClassPayload = CreateClassRequest;

export type QuerySearchStudent = {
  page: number;
  perPage: number;
  filterName: string;
  filterPhone: string;
  filterIdStudent: string;
  filterStudentId: string;
};

export type StudentListResponse = ApiListResponse<Student>;

export type AttendanceStatus = 'Có mặt' | 'Muộn' | 'Vắng mặt';

export type Student = {
  studentId: string;
  name: string;
  phone: string;
  email: string;
  idStudent: string;
  gender: string;
  attendanceStatus?: AttendanceStatus;
};

export type ClassStudent = {
  key: string;
  name: string;
  role: string;
  id: string;
  status: 'Có mặt' | 'Vắng mặt';
  gpa: number;
  color: string;
};
