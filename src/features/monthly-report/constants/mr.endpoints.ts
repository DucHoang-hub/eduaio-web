export const MonthlyReportEndpoints = {
  GET_REPORTS: '/monthly-reports',
  UPSERT_REPORT: '/monthly-reports',
  DELETE_REPORT: '/monthly-reports',
  SEND_REPORTS: '/monthly-reports/send',
  MARK_PAID: '/monthly-reports/pay',
  BANK_CONFIG: '/monthly-reports/bank-config',
} as const;

export const DailyFeedbackEndpoints = {
  BY_CLASS: (classId: string | number) => `/classes/${classId}/daily-feedbacks`,
  BY_ID: (classId: string | number, feedbackId: number) =>
    `/classes/${classId}/daily-feedbacks/${feedbackId}`,
} as const;
