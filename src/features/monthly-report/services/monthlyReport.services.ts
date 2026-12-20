import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import type { QueryHookOptions } from '@/types/app.types';

import {
  getMonthlyReportsApi,
  markMonthlyReportPaidApi,
  sendMonthlyReportsApi,
  upsertMonthlyReportApi,
} from '../api/monthlyReport.api';
import { useMonthlyReportStore } from '../stores/monthlyReport.store';
import type {
  GetMonthlyReportsParams,
  MonthlyReport,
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

const filterReportsLocally = (
  reports: MonthlyReport[],
  params?: GetMonthlyReportsParams
): MonthlyReport[] => {
  return reports.filter(report => {
    if (params?.month && report.month !== params.month) return false;
    if (params?.classId && report.classId !== params.classId) return false;
    if (params?.status && report.status !== params.status) return false;
    return true;
  });
};

// TODO: Connect BE
export const useGetMonthlyReports = (
  params?: GetMonthlyReportsParams,
  options?: QueryHookOptions<MonthlyReport[]>
) => {
  return useQuery<MonthlyReport[]>({
    queryKey: ['getMonthlyReportsApi', params ?? null],
    queryFn: async () => {
      try {
        const res = await getMonthlyReportsApi(params);
        const data = unwrapData<MonthlyReport[]>(res.data);
        if (Array.isArray(data)) {
          return data;
        }
      } catch {
        // Fallback to persisted local store until BE endpoint is connected
      }
      const localReports = useMonthlyReportStore.getState().reports;
      return filterReportsLocally(localReports, params);
    },
    ...options,
  });
};

// TODO: Connect BE
export const useUpsertMonthlyReport = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ['upsertMonthlyReportApi'],
    mutationFn: async (
      payload: UpsertMonthlyReportPayload
    ): Promise<MonthlyReport> => {
      try {
        const res = await upsertMonthlyReportApi(payload);
        const data = unwrapData<MonthlyReport>(res.data);
        if (data?.id) {
          useMonthlyReportStore.getState().upsertReport(data);
          return data;
        }
      } catch {
        // Keep local store responsive when BE endpoint is not yet live
      }
      return useMonthlyReportStore.getState().upsertReport(payload);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['getMonthlyReportsApi'] });
    },
  });
};

// TODO: Connect BE
export const useSendMonthlyReports = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ['sendMonthlyReportsApi'],
    mutationFn: async (ids: string[]): Promise<MonthlyReport[]> => {
      try {
        const res = await sendMonthlyReportsApi({ ids });
        const data = unwrapData<MonthlyReport[]>(res.data);
        if (Array.isArray(data)) {
          useMonthlyReportStore.getState().sendReports(ids);
          return data;
        }
      } catch {
        // Keep local store responsive when BE endpoint is not yet live
      }
      return useMonthlyReportStore.getState().sendReports(ids);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['getMonthlyReportsApi'] });
    },
  });
};

// TODO: Connect BE
export const useMarkMonthlyReportPaid = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ['markMonthlyReportPaidApi'],
    mutationFn: async (id: string): Promise<MonthlyReport | null> => {
      try {
        const res = await markMonthlyReportPaidApi({ id });
        const data = unwrapData<MonthlyReport>(res.data);
        if (data?.id) {
          useMonthlyReportStore.getState().markReportPaid(id);
          return data;
        }
      } catch {
        // Keep local store responsive when BE endpoint is not yet live
      }
      return useMonthlyReportStore.getState().markReportPaid(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['getMonthlyReportsApi'] });
    },
  });
};
