export type HomeworkStatus = 'COMPLETE' | 'INCOMPLETE' | 'NOT_DONE';

export type AttendanceStatus = 'PRESENT' | 'LATE' | 'ABSENT';

export type PaymentMethod = 'TRANSFER' | 'CASH';

export type ClassType = 'SCHOOL' | 'TUTOR';

export type ReportStatus = 'DRAFT' | 'SENT' | 'PENDING_VERIFY' | 'PAID';

export interface SessionRecord {
  id?: number;
  date: string; // 'YYYY-MM-DD'
  attendanceStatus: AttendanceStatus;
  homeworkStatus: HomeworkStatus;
  note?: string;
}

export interface VietQrBankOption {
  code: string;
  shortName: string;
  name: string;
  bin: string;
}

export interface BankAccountInfo {
  bankBin: string;
  bankShortName: string;
  accountNumber: string;
  accountName: string;
}

export interface ReviewSuggestionItem {
  id: string;
  label: string;
  content: string;
}

export interface MonthlyReportClassOption {
  id: string;
  name: string;
  classType?: ClassType;
}

export interface MonthlyReport {
  id: string;
  month: string; // 'YYYY-MM'
  classId: string;
  className: string;
  classType?: ClassType;
  studentId: string;
  studentCode: string;
  studentName: string;
  parentName: string;
  parentPhone: string;
  parentEmail?: string;
  teacherName: string;
  algebraTags: string[];
  algebraComment: string;
  geometryTags: string[];
  geometryComment: string;
  homeworkStatus: HomeworkStatus;
  homeworkNote: string;
  homeworkSessions: SessionRecord[];
  sessionsCount: number;
  sessionFee?: number;
  tuitionAmount: number;
  transferNote: string;
  bankAccount: BankAccountInfo;
  status: ReportStatus;
  paymentCode?: string;
  qrPayload?: string | null;
  claimedAmount?: number | null;
  claimedMethod?: PaymentMethod | null;
  claimedTransactionRef?: string | null;
  claimedNote?: string | null;
  claimedAt?: string | null;
  claimedBy?: number | null;
  sentAt?: string;
  paidAt?: string;
  paidAmount?: number;
  paymentMethod?: PaymentMethod;
  transactionRef?: string;
  paymentNote?: string;
  verifiedBy?: number;
  verifiedAt?: string | null;
  paymentSource?: 'MANUAL' | 'WEBHOOK' | null;
  rejectReason?: string | null;
  updatedAt: string;
}

export type UpsertMonthlyReportPayload = Omit<
  MonthlyReport,
  'id' | 'updatedAt'
> & {
  id?: string;
};

export interface GetMonthlyReportsParams {
  month?: string;
  classId?: string;
  status?: ReportStatus;
}

export interface SendMonthlyReportsRequest {
  ids: string[];
}

export interface MarkMonthlyReportPaidRequest {
  id: string;
  paidAmount: number;
  paymentMethod: PaymentMethod;
  transactionRef?: string;
  paymentNote?: string;
  paidAt?: string;
}

export interface ClaimPaymentRequest {
  id: string;
  paidAmount: number;
  paymentMethod: PaymentMethod;
  transactionRef?: string;
  paymentNote?: string;
}

export interface RejectPaymentRequest {
  id: string;
  reason: string;
}

export interface UpdateBankConfigRequest extends BankAccountInfo {
  currentPassword: string;
  applyToDrafts?: boolean;
}

export interface MonthlyReportStats {
  total: number;
  draft: number;
  sent: number;
  pendingVerify: number;
  paid: number;
}

// Self-contained daily-feedback types to avoid cross-feature dependencies
export interface DailyFeedbackRecord {
  id: number;
  classId: number;
  scheduleId?: number | null;
  studentId: string;
  studentName?: string | null;
  sessionDate: string;
  attendanceStatus: AttendanceStatus;
  homeworkStatus: HomeworkStatus;
  note?: string | null;
  algebraNote?: string | null;
  geometryNote?: string | null;
}

export interface GetDailyFeedbacksParams {
  classId: string | number;
  month?: string;
  sessionDate?: string;
  studentId?: string;
}

export interface UpsertDailyFeedbackPayload {
  classId: string | number;
  studentId: string;
  studentName?: string;
  sessionDate: string;
  attendanceStatus: AttendanceStatus;
  homeworkStatus: HomeworkStatus;
  note?: string;
}

export interface DeleteDailyFeedbackParams {
  classId: string | number;
  feedbackId: number;
}
