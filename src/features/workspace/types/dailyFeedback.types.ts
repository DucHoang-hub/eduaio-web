export type DailyAttendanceStatus = 'PRESENT' | 'LATE' | 'ABSENT';
export type HomeworkStatus = 'COMPLETE' | 'INCOMPLETE' | 'NOT_DONE';

export type DailyFeedbackItem = {
  id: number;
  classId: number;
  scheduleId?: number | null;
  studentId: string;
  studentName?: string | null;
  sessionDate: string;
  attendanceStatus: DailyAttendanceStatus;
  homeworkStatus: HomeworkStatus;
  note?: string | null;
  algebraNote?: string | null;
  geometryNote?: string | null;
  teacherId?: number | null;
  createdAt?: string | null;
  updatedAt?: string | null;
};

export type CalendarEventItem = {
  id: number;
  classId: number;
  className: string;
  classType?: 'SCHOOL' | 'TUTOR' | null;
  studentId: string;
  studentName: string;
  studentColor: string;
  sessionFee?: number | null;
  sessionDate: string;
  attendanceStatus: DailyAttendanceStatus;
  homeworkStatus: HomeworkStatus;
  note?: string | null;
};

export type CalendarStudentItem = {
  classId: number;
  className: string;
  classType?: 'SCHOOL' | 'TUTOR' | null;
  studentId: string;
  name: string;
  color: string;
  sessionFee?: number | null;
  phone?: string | null;
};

export type DailyFeedbackCalendarResponse = {
  month: string;
  events: CalendarEventItem[];
  students: CalendarStudentItem[];
};

export type DailyFeedbackSessionItem = {
  id?: number;
  sessionDate: string;
  attendanceStatus: DailyAttendanceStatus;
  homeworkStatus: HomeworkStatus;
  note?: string | null;
};

export type DailyFeedbackStudentSummary = {
  studentId: string;
  studentName?: string | null;
  attendedSessions: number;
  absentSessions: number;
  lateSessions: number;
  sessionDates: string[];
  completeDates: string[];
  incompleteDates: string[];
  notDoneDates: string[];
  compiledNotes: string;
  sessions?: DailyFeedbackSessionItem[];
};

export type DailyFeedbackMonthlySummaryResponse = {
  classId: number;
  month: string;
  students: DailyFeedbackStudentSummary[];
};

export type GetDailyFeedbackCalendarParams = {
  month: string;
  classId?: string | number;
};

export type GetDailyFeedbacksParams = {
  classId: string | number;
  month?: string;
  sessionDate?: string;
  studentId?: string;
};

export type GetDailyFeedbackMonthlySummaryParams = {
  classId: string | number;
  month: string;
  studentId?: string;
};

export type UpsertDailyFeedbackRequest = {
  classId: string | number;
  studentId: string;
  studentName?: string;
  sessionDate: string;
  attendanceStatus: DailyAttendanceStatus;
  homeworkStatus: HomeworkStatus;
  note?: string | null;
  algebraNote?: string | null;
  geometryNote?: string | null;
  scheduleId?: number | null;
};

export type DeleteDailyFeedbackParams = {
  classId: string | number;
  feedbackId: number;
};
