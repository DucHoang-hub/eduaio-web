import type { AxiosResponse } from 'axios';

import { instanceApi } from '@/api/base-api';
import type { ApiResponse } from '@/types/app.types';

import { MonthlyReportEndpoints } from '../constants/monthlyReport.endpoints';
import type {
  GetMonthlyReportsParams,
  MarkMonthlyReportPaidRequest,
  MonthlyReport,
  SendMonthlyReportsRequest,
  UpsertMonthlyReportPayload,
} from '../types/monthlyReport.types';

// TODO: Connect BE
export const getMonthlyReportsApi = (
  params?: GetMonthlyReportsParams
): Promise<AxiosResponse<ApiResponse<MonthlyReport[]> | MonthlyReport[]>> => {
  return instanceApi.get(MonthlyReportEndpoints.GET_REPORTS, { params });
};

// TODO: Connect BE
export const upsertMonthlyReportApi = (
  payload: UpsertMonthlyReportPayload
): Promise<AxiosResponse<ApiResponse<MonthlyReport> | MonthlyReport>> => {
  return instanceApi.post(MonthlyReportEndpoints.UPSERT_REPORT, payload);
};

// TODO: Connect BE
export const sendMonthlyReportsApi = (
  payload: SendMonthlyReportsRequest
): Promise<AxiosResponse<ApiResponse<MonthlyReport[]> | MonthlyReport[]>> => {
  return instanceApi.post(MonthlyReportEndpoints.SEND_REPORTS, payload);
};

// TODO: Connect BE
export const markMonthlyReportPaidApi = (
  payload: MarkMonthlyReportPaidRequest
): Promise<AxiosResponse<ApiResponse<MonthlyReport> | MonthlyReport>> => {
  return instanceApi.post(MonthlyReportEndpoints.MARK_PAID, payload);
};
