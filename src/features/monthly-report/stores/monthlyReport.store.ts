import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import {
  DEFAULT_TEACHER_BANK_ACCOUNT,
  INITIAL_MONTHLY_REPORTS,
} from '../constants/monthlyReport.constants';
import type {
  BankAccountInfo,
  MonthlyReport,
  UpsertMonthlyReportPayload,
} from '../types/monthlyReport.types';

interface MonthlyReportState {
  reports: MonthlyReport[];
  defaultBankAccount: BankAccountInfo;
  upsertReport: (payload: UpsertMonthlyReportPayload) => MonthlyReport;
  sendReports: (ids: string[]) => MonthlyReport[];
  markReportPaid: (id: string) => MonthlyReport | null;
  updateDefaultBankAccount: (
    bankAccount: BankAccountInfo,
    applyToDrafts?: boolean
  ) => void;
  resetMockReports: () => void;
}

export const useMonthlyReportStore = create<MonthlyReportState>()(
  persist(
    (set, get) => ({
      reports: INITIAL_MONTHLY_REPORTS,
      defaultBankAccount: DEFAULT_TEACHER_BANK_ACCOUNT,

      upsertReport: payload => {
        const now = new Date().toISOString();
        const existingIndex = payload.id
          ? get().reports.findIndex(item => item.id === payload.id)
          : get().reports.findIndex(
              item =>
                item.month === payload.month &&
                item.classId === payload.classId &&
                item.studentCode === payload.studentCode
            );

        if (existingIndex >= 0) {
          const existing = get().reports[existingIndex];
          const updated: MonthlyReport = {
            ...existing,
            ...payload,
            id: existing.id,
            updatedAt: now,
          };

          set(state => ({
            reports: state.reports.map(item =>
              item.id === existing.id ? updated : item
            ),
          }));

          return updated;
        }

        const created: MonthlyReport = {
          ...payload,
          id:
            payload.id ||
            `report-${payload.month}-${payload.studentCode}-${Date.now()}`,
          updatedAt: now,
        };

        set(state => ({
          reports: [created, ...state.reports],
        }));

        return created;
      },

      sendReports: ids => {
        if (ids.length === 0) return [];
        const idSet = new Set(ids);
        const now = new Date().toISOString();
        const updatedList: MonthlyReport[] = [];

        set(state => ({
          reports: state.reports.map(report => {
            if (!idSet.has(report.id)) return report;
            const next: MonthlyReport = {
              ...report,
              status: report.status === 'PAID' ? 'PAID' : 'SENT',
              sentAt: report.sentAt ?? now,
              updatedAt: now,
            };
            updatedList.push(next);
            return next;
          }),
        }));

        return updatedList;
      },

      markReportPaid: id => {
        const existing = get().reports.find(item => item.id === id);
        if (!existing) return null;

        const now = new Date().toISOString();
        const updated: MonthlyReport = {
          ...existing,
          status: 'PAID',
          sentAt: existing.sentAt ?? now,
          paidAt: now,
          updatedAt: now,
        };

        set(state => ({
          reports: state.reports.map(item => (item.id === id ? updated : item)),
        }));

        return updated;
      },

      updateDefaultBankAccount: (bankAccount, applyToDrafts = false) => {
        const now = new Date().toISOString();
        set(state => ({
          defaultBankAccount: { ...bankAccount },
          reports: applyToDrafts
            ? state.reports.map(item =>
                item.status === 'DRAFT'
                  ? {
                      ...item,
                      bankAccount: { ...bankAccount },
                      updatedAt: now,
                    }
                  : item
              )
            : state.reports,
        }));
      },

      resetMockReports: () => {
        set({
          reports: INITIAL_MONTHLY_REPORTS,
          defaultBankAccount: DEFAULT_TEACHER_BANK_ACCOUNT,
        });
      },
    }),
    {
      name: 'eduaio_monthly_reports_storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
