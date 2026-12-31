import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import type { QueryHookOptions } from '@/types/app.types';

import {
  deleteMonthlyReportApi,
  getBankConfigApi,
  getMonthlyReportsApi,
  markMonthlyReportPaidApi,
  sendMonthlyReportsApi,
  updateBankConfigApi,
  upsertMonthlyReportApi,
} from '../api/monthlyReport.api';
import { EMPTY_BANK_ACCOUNT } from '../constants/monthlyReport.constants';
import { useMonthlyReportStore } from '../stores/monthlyReport.store';
import type {
  BankAccountInfo,
  GetMonthlyReportsParams,
  MonthlyReport,
  UpdateBankConfigRequest,
  UpsertMonthlyReportPayload,
} from '../types/monthlyReport.types';

const unwrapData = <T>(payload: unknown): T | null => {
  if (!payload || typeof payload !== 'object') return null;
  const record = payload as Record<string, unknown>;
  if ('data' in record && record.data !== undefined) {
    return record.data as T;
  }
  return payload as T;
};

const normalizeBankAccount = (
  raw?: Partial<BankAccountInfo> | null
): BankAccountInfo => ({
  bankBin: raw?.bankBin ?? '',
  bankShortName: raw?.bankShortName ?? '',
  accountNumber: raw?.accountNumber ?? '',
  accountName: raw?.accountName ?? '',
});

const normalizeReport = (raw: MonthlyReport): MonthlyReport => ({
  ...raw,
  id: String(raw.id),
  classId: String(raw.classId),
  studentId: String(raw.studentId ?? ''),
  algebraTags: Array.isArray(raw.algebraTags) ? raw.algebraTags : [],
  algebraComment: raw.algebraComment ?? '',
  geometryTags: Array.isArray(raw.geometryTags) ? raw.geometryTags : [],
  geometryComment: raw.geometryComment ?? '',
  homeworkNote: raw.homeworkNote ?? '',
  bankAccount: normalizeBankAccount(raw.bankAccount),
});

export const useGetMonthlyReports = (
  params?: GetMonthlyReportsParams,
  options?: QueryHookOptions<MonthlyReport[]>
) => {
  return useQuery<MonthlyReport[]>({
    queryKey: ['getMonthlyReportsApi', params ?? null],
    queryFn: async () => {
      const res = await getMonthlyReportsApi(params);
      const raw = unwrapData<MonthlyReport[] | { list?: MonthlyReport[] }>(
        res.data
      );
      const list = Array.isArray(raw)
        ? raw
        : Array.isArray(raw?.list)
          ? raw.list
          : [];
      const normalized = list.map(normalizeReport);
      useMonthlyReportStore.getState().setReports(normalized);
      return normalized;
    },
    ...options,
  });
};

export const useUpsertMonthlyReport = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ['upsertMonthlyReportApi'],
    mutationFn: async (
      payload: UpsertMonthlyReportPayload
    ): Promise<MonthlyReport> => {
      const res = await upsertMonthlyReportApi(payload);
      const data = unwrapData<MonthlyReport>(res.data);
      if (!data?.id) {
        throw new Error('Phản hồi lưu phiếu báo cáo không hợp lệ.');
      }
      const normalized = normalizeReport(data);
      useMonthlyReportStore.getState().upsertReport(normalized);
      return normalized;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['getMonthlyReportsApi'] });
    },
  });
};

export const useDeleteMonthlyReport = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ['deleteMonthlyReportApi'],
    mutationFn: async (id: string) => {
      await deleteMonthlyReportApi(id);
      useMonthlyReportStore.getState().removeReport(id);
      return { id };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['getMonthlyReportsApi'] });
    },
  });
};

export const useSendMonthlyReports = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ['sendMonthlyReportsApi'],
    mutationFn: async (ids: string[]): Promise<MonthlyReport[]> => {
      const res = await sendMonthlyReportsApi({ ids });
      const raw = unwrapData<MonthlyReport[]>(res.data);
      const list = Array.isArray(raw) ? raw.map(normalizeReport) : [];
      list.forEach(item => {
        useMonthlyReportStore.getState().upsertReport(item);
      });
      return list;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['getMonthlyReportsApi'] });
    },
  });
};

export const useMarkMonthlyReportPaid = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ['markMonthlyReportPaidApi'],
    mutationFn: async (id: string): Promise<MonthlyReport> => {
      const res = await markMonthlyReportPaidApi({ id });
      const data = unwrapData<MonthlyReport>(res.data);
      if (!data?.id) {
        throw new Error('Phản hồi xác nhận thanh toán không hợp lệ.');
      }
      const normalized = normalizeReport(data);
      useMonthlyReportStore.getState().upsertReport(normalized);
      return normalized;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['getMonthlyReportsApi'] });
    },
  });
};

export const useGetBankConfig = (
  options?: QueryHookOptions<BankAccountInfo>
) => {
  return useQuery<BankAccountInfo>({
    queryKey: ['getBankConfigApi'],
    queryFn: async () => {
      const res = await getBankConfigApi();
      const data = unwrapData<BankAccountInfo>(res.data);
      const normalized = data
        ? normalizeBankAccount(data)
        : { ...EMPTY_BANK_ACCOUNT };
      useMonthlyReportStore.getState().setDefaultBankAccount(normalized);
      return normalized;
    },
    ...options,
  });
};

export const useUpdateBankConfig = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ['updateBankConfigApi'],
    mutationFn: async (
      payload: UpdateBankConfigRequest
    ): Promise<BankAccountInfo> => {
      const res = await updateBankConfigApi(payload);
      const data = unwrapData<BankAccountInfo>(res.data);
      const normalized = normalizeBankAccount(data ?? payload);
      useMonthlyReportStore.getState().setDefaultBankAccount(normalized);
      return normalized;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['getBankConfigApi'] });
      queryClient.invalidateQueries({ queryKey: ['getMonthlyReportsApi'] });
    },
  });
};
