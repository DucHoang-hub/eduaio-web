import type { AxiosResponse } from 'axios';

import { instanceApi } from '@/api/base-api';
import type { ApiResponse } from '@/types/app.types';

import {
  DailyFeedbackEndpoints,
  MonthlyReportEndpoints,
} from '../constants/mr.endpoints';
import type {
  BankAccountInfo,
  ClaimPaymentRequest,
  DailyFeedbackRecord,
  DeleteDailyFeedbackParams,
  GetDailyFeedbacksParams,
  GetMonthlyReportsParams,
  MarkMonthlyReportPaidRequest,
  MonthlyReport,
  RejectPaymentRequest,
  SendMonthlyReportsRequest,
  UpdateBankConfigRequest,
  UpsertDailyFeedbackPayload,
  UpsertMonthlyReportPayload,
} from '../types/mr.types';

export const getMonthlyReportsApi = (
  params?: GetMonthlyReportsParams
): Promise<AxiosResponse<ApiResponse<MonthlyReport[]> | MonthlyReport[]>> => {
  return instanceApi.get(MonthlyReportEndpoints.GET_REPORTS, { params });
};

export const upsertMonthlyReportApi = (
  payload: UpsertMonthlyReportPayload
): Promise<AxiosResponse<ApiResponse<MonthlyReport> | MonthlyReport>> => {
  return instanceApi.post(MonthlyReportEndpoints.UPSERT_REPORT, payload);
};

export const deleteMonthlyReportApi = (
  id: string
): Promise<AxiosResponse<ApiResponse<unknown>>> => {
  return instanceApi.delete(`${MonthlyReportEndpoints.DELETE_REPORT}/${id}`);
};

export const sendMonthlyReportsApi = (
  payload: SendMonthlyReportsRequest
): Promise<AxiosResponse<ApiResponse<MonthlyReport[]> | MonthlyReport[]>> => {
  return instanceApi.post(MonthlyReportEndpoints.SEND_REPORTS, payload);
};

export const claimMonthlyReportPaymentApi = (
  payload: ClaimPaymentRequest
): Promise<AxiosResponse<ApiResponse<MonthlyReport> | MonthlyReport>> => {
  return instanceApi.post(MonthlyReportEndpoints.CLAIM_PAYMENT, payload);
};

export const rejectMonthlyReportPaymentApi = (
  payload: RejectPaymentRequest
): Promise<AxiosResponse<ApiResponse<MonthlyReport> | MonthlyReport>> => {
  return instanceApi.post(MonthlyReportEndpoints.REJECT_PAYMENT, payload);
};

export const markMonthlyReportPaidApi = (
  payload: MarkMonthlyReportPaidRequest
): Promise<AxiosResponse<ApiResponse<MonthlyReport> | MonthlyReport>> => {
  return instanceApi.post(MonthlyReportEndpoints.MARK_PAID, payload);
};

export const getBankConfigApi = (): Promise<
  AxiosResponse<ApiResponse<BankAccountInfo> | BankAccountInfo>
> => {
  return instanceApi.get(MonthlyReportEndpoints.BANK_CONFIG);
};

export const updateBankConfigApi = (
  payload: UpdateBankConfigRequest
): Promise<AxiosResponse<ApiResponse<BankAccountInfo> | BankAccountInfo>> => {
  return instanceApi.put(MonthlyReportEndpoints.BANK_CONFIG, payload);
};

// Self-contained daily-feedback endpoints
export const getDailyFeedbacksApi = ({
  classId,
  month,
  sessionDate,
  studentId,
}: GetDailyFeedbacksParams): Promise<
  AxiosResponse<ApiResponse<DailyFeedbackRecord[]> | DailyFeedbackRecord[]>
> => {
  return instanceApi.get(DailyFeedbackEndpoints.BY_CLASS(classId), {
    params: {
      month: month || undefined,
      sessionDate: sessionDate || undefined,
      studentId: studentId || undefined,
    },
  });
};

export const upsertDailyFeedbackApi = ({
  classId,
  ...body
}: UpsertDailyFeedbackPayload): Promise<
  AxiosResponse<ApiResponse<DailyFeedbackRecord> | DailyFeedbackRecord>
> => {
  return instanceApi.post(DailyFeedbackEndpoints.BY_CLASS(classId), body);
};

export const deleteDailyFeedbackApi = ({
  classId,
  feedbackId,
}: DeleteDailyFeedbackParams): Promise<AxiosResponse<ApiResponse<unknown>>> => {
  return instanceApi.delete(DailyFeedbackEndpoints.BY_ID(classId, feedbackId));
};
