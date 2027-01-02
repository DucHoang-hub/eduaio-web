import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import type { QueryHookOptions } from '@/types/app.types';

import {
  claimMonthlyReportPaymentApi,
  deleteDailyFeedbackApi,
  deleteMonthlyReportApi,
  getBankConfigApi,
  getDailyFeedbacksApi,
  getMonthlyReportsApi,
  markMonthlyReportPaidApi,
  rejectMonthlyReportPaymentApi,
  sendMonthlyReportsApi,
  updateBankConfigApi,
  upsertDailyFeedbackApi,
  upsertMonthlyReportApi,
} from '../api/mr.api';
import { DEFAULT_SESSION_FEE, EMPTY_BANK_ACCOUNT } from '../constants/mr.const';
import { normalizeSessionRecords } from '../helpers/mr.helpers';
import { useMonthlyReportStore } from '../stores/mr.store';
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
  UpdateBankConfigRequest,
  UpsertDailyFeedbackPayload,
  UpsertMonthlyReportPayload,
} from '../types/mr.types';

export const unwrapMonthlyReportData = <T>(payload: unknown): T | null => {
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

const normalizeReport = (raw: MonthlyReport): MonthlyReport => {
  const homeworkSessions = normalizeSessionRecords(raw.homeworkSessions);
  const rawSessionFee = Number(raw.sessionFee);
  const sessionFee =
    Number.isFinite(rawSessionFee) && rawSessionFee > 0
      ? rawSessionFee
      : DEFAULT_SESSION_FEE;

  return {
    ...raw,
    id: String(raw.id),
    classId: String(raw.classId),
    classType:
      raw.classType === 'TUTOR' || raw.classType === 'SCHOOL'
        ? raw.classType
        : undefined,
    studentId: String(raw.studentId ?? ''),
    algebraTags: Array.isArray(raw.algebraTags) ? raw.algebraTags : [],
    algebraComment: raw.algebraComment ?? '',
    geometryTags: Array.isArray(raw.geometryTags) ? raw.geometryTags : [],
    geometryComment: raw.geometryComment ?? '',
    homeworkStatus: raw.homeworkStatus ?? 'COMPLETE',
    homeworkNote: raw.homeworkNote ?? '',
    homeworkSessions,
    sessionsCount: Number.isFinite(Number(raw.sessionsCount))
      ? Number(raw.sessionsCount)
      : 0,
    sessionFee,
    tuitionAmount: Number.isFinite(Number(raw.tuitionAmount))
      ? Number(raw.tuitionAmount)
      : 0,
    paymentCode: raw.paymentCode ?? undefined,
    qrPayload:
      typeof raw.qrPayload === 'string'
        ? raw.qrPayload
        : (raw.qrPayload ?? null),
    claimedAmount:
      raw.claimedAmount !== undefined && raw.claimedAmount !== null
        ? Number(raw.claimedAmount)
        : null,
    claimedMethod:
      raw.claimedMethod === 'CASH' || raw.claimedMethod === 'TRANSFER'
        ? raw.claimedMethod
        : null,
    claimedTransactionRef: raw.claimedTransactionRef ?? null,
    claimedNote: raw.claimedNote ?? null,
    claimedAt: raw.claimedAt ?? null,
    claimedBy:
      raw.claimedBy !== undefined && raw.claimedBy !== null
        ? Number(raw.claimedBy)
        : null,
    paidAmount:
      raw.paidAmount !== undefined && raw.paidAmount !== null
        ? Number(raw.paidAmount)
        : undefined,
    paymentMethod:
      raw.paymentMethod === 'CASH' || raw.paymentMethod === 'TRANSFER'
        ? raw.paymentMethod
        : undefined,
    transactionRef: raw.transactionRef ?? undefined,
    paymentNote: raw.paymentNote ?? undefined,
    verifiedBy:
      raw.verifiedBy !== undefined && raw.verifiedBy !== null
        ? Number(raw.verifiedBy)
        : undefined,
    verifiedAt: raw.verifiedAt ?? null,
    paymentSource:
      raw.paymentSource === 'MANUAL' || raw.paymentSource === 'WEBHOOK'
        ? raw.paymentSource
        : null,
    rejectReason: raw.rejectReason ?? null,
    bankAccount: normalizeBankAccount(raw.bankAccount),
  };
};

export const useGetMonthlyReports = (
  params?: GetMonthlyReportsParams,
  options?: QueryHookOptions<MonthlyReport[]>
) => {
  return useQuery<MonthlyReport[]>({
    queryKey: ['getMonthlyReportsApi', params ?? null],
    queryFn: async () => {
      const res = await getMonthlyReportsApi(params);
      const raw = unwrapMonthlyReportData<
        MonthlyReport[] | { list?: MonthlyReport[] }
      >(res.data);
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
      const data = unwrapMonthlyReportData<MonthlyReport>(res.data);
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
      const raw = unwrapMonthlyReportData<MonthlyReport[]>(res.data);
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

export const useClaimMonthlyReportPayment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ['claimMonthlyReportPaymentApi'],
    mutationFn: async (
      payload: ClaimPaymentRequest
    ): Promise<MonthlyReport> => {
      const res = await claimMonthlyReportPaymentApi(payload);
      const data = unwrapMonthlyReportData<MonthlyReport>(res.data);
      if (!data?.id) {
        throw new Error('Phản hồi gửi báo đã chuyển khoản không hợp lệ.');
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

export const useRejectMonthlyReportPayment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ['rejectMonthlyReportPaymentApi'],
    mutationFn: async (
      payload: RejectPaymentRequest
    ): Promise<MonthlyReport> => {
      const res = await rejectMonthlyReportPaymentApi(payload);
      const data = unwrapMonthlyReportData<MonthlyReport>(res.data);
      if (!data?.id) {
        throw new Error('Phản hồi từ chối xác nhận thanh toán không hợp lệ.');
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

export const useMarkMonthlyReportPaid = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ['markMonthlyReportPaidApi'],
    mutationFn: async (
      payload: MarkMonthlyReportPaidRequest
    ): Promise<MonthlyReport> => {
      const res = await markMonthlyReportPaidApi(payload);
      const data = unwrapMonthlyReportData<MonthlyReport>(res.data);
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
      const data = unwrapMonthlyReportData<BankAccountInfo>(res.data);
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
      const data = unwrapMonthlyReportData<BankAccountInfo>(res.data);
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

export const fetchDailyFeedbacksList = async (
  params: GetDailyFeedbacksParams
): Promise<DailyFeedbackRecord[]> => {
  const res = await getDailyFeedbacksApi(params);
  const raw = unwrapMonthlyReportData<DailyFeedbackRecord[]>(res.data);
  return Array.isArray(raw) ? raw : [];
};

export const useGetClassDailyFeedbacks = (
  classId?: string | number,
  month?: string
) => {
  const numericClassId = Number(classId);
  const enabled =
    Number.isFinite(numericClassId) && numericClassId > 0 && Boolean(month);

  return useQuery<DailyFeedbackRecord[]>({
    queryKey: ['getClassDailyFeedbacksApi', String(classId ?? ''), month ?? ''],
    queryFn: () =>
      fetchDailyFeedbacksList({
        classId: numericClassId,
        month,
      }),
    enabled,
  });
};

export const useUpsertDailyFeedback = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ['upsertDailyFeedbackApi'],
    mutationFn: async (
      payload: UpsertDailyFeedbackPayload
    ): Promise<DailyFeedbackRecord> => {
      const res = await upsertDailyFeedbackApi(payload);
      const data = unwrapMonthlyReportData<DailyFeedbackRecord>(res.data);
      if (!data?.id) {
        throw new Error('Phản hồi lưu buổi học không hợp lệ.');
      }
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['getDailyFeedbackCalendarApi'],
      });
      queryClient.invalidateQueries({ queryKey: ['getMonthlyReportsApi'] });
    },
  });
};

export const useDeleteDailyFeedback = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ['deleteDailyFeedbackApi'],
    mutationFn: async (params: DeleteDailyFeedbackParams) => {
      await deleteDailyFeedbackApi(params);
      return params;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['getDailyFeedbackCalendarApi'],
      });
      queryClient.invalidateQueries({ queryKey: ['getMonthlyReportsApi'] });
    },
  });
};
