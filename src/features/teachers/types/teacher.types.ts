import type { UploadFile } from 'antd';

import type { ApiListResponse, ApiResponse } from '@/types/app.types';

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
  semester?: string;
  academicYear?: string;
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
  filterStudentId: string;
  filterClass: string;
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
  sessionFee?: number | null;
  color?: string | null;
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

// --- Nhóm Lớp học ---
export type QueryClassDetail = {
  id?: string;
};

export type UpdateClassRequest = {
  id?: string;
  className?: string;
  classType?: 'SCHOOL' | 'TUTOR';
  classCode?: string;
  semester?: string;
  academicYear?: string;
  schoolLevel?: string;
  gradeLevel?: string;
  organizationType?: string;
  room?: string;
  teachingLocation?: string;
  locationAddress?: string;
  description?: string;
  targetStudents?: number;
};

// --- Nhóm Lịch học ---
export type ScheduleItemDto = {
  id: string;
  classId?: string;
  date: string;
  startTime: string;
  endTime: string;
  content: string;
  room?: string;
};

export type QueryScheduleParams = {
  classId?: string;
  startDate?: string;
  endDate?: string;
};

export type CreateScheduleRequest = Omit<ScheduleItemDto, 'id'> & {
  id?: string;
};
export type UpdateScheduleRequest = Partial<ScheduleItemDto>;
export type DeleteScheduleParams = {
  id: string;
  classId?: string;
};

// --- Nhóm Học sinh theo lớp ---
export type QueryClassStudents = {
  classId?: string;
  page?: number;
  perPage?: number;
  search?: string;
  filterName?: string;
  filterPhone?: string;
  filterStudentId?: string;
  filterClass?: string;
};

export type AddStudentFormValues = {
  studentId?: string;
  name: string;
  idStudent?: string;
  phone?: string;
  email?: string;
  gender?: string;
  sessionFee?: number | null;
  color?: string | null;
};

export type CreateClassStudentRequest = {
  classId?: string;
  studentId?: string;
  name: string;
  idStudent?: string;
  phone?: string;
  email?: string;
  gender?: string;
  sessionFee?: number | null;
  color?: string | null;
};

export type UpdateClassStudentRequest = {
  classId: string | number;
  studentId: string;
  name?: string;
  phone?: string;
  email?: string;
  idStudent?: string;
  gender?: string;
  attendanceStatus?: AttendanceStatus | string;
  sessionFee?: number | null;
  color?: string | null;
};

export type ImportClassStudentsRequest = {
  classId: string | number;
  file: File;
};

export type ImportClassStudentsResult = {
  importedCount: number;
  updatedCount: number;
  totalStudents: number;
  students: Student[];
};

export type ImportClassStudentsResponse =
  ApiResponse<ImportClassStudentsResult>;
