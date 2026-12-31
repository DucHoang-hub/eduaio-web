import type { AxiosResponse } from 'axios';

import { instanceApi } from '@/api/base-api';
import type { ApiResponse } from '@/types/app.types';

import { MonthlyReportEndpoints } from '../constants/monthlyReport.endpoints';
import type {
  BankAccountInfo,
  GetMonthlyReportsParams,
  MarkMonthlyReportPaidRequest,
  MonthlyReport,
  SendMonthlyReportsRequest,
  UpdateBankConfigRequest,
  UpsertMonthlyReportPayload,
} from '../types/monthlyReport.types';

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
