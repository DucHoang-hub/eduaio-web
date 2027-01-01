export type HomeworkStatus = 'COMPLETE' | 'INCOMPLETE' | 'NOT_DONE';

export type ReportStatus = 'DRAFT' | 'SENT' | 'PAID';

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
}

export interface MonthlyReport {
  id: string;
  month: string; // 'YYYY-MM'
  classId: string;
  className: string;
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
  sessionsCount: number;
  tuitionAmount: number;
  transferNote: string;
  bankAccount: BankAccountInfo;
  status: ReportStatus;
  sentAt?: string;
  paidAt?: string;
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
}

export type UpdateBankConfigRequest = BankAccountInfo;

export interface MonthlyReportStats {
  total: number;
  draft: number;
  sent: number;
  paid: number;
}
