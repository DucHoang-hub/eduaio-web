import { create } from 'zustand';

import { EMPTY_BANK_ACCOUNT } from '../constants/mr.const';
import type { BankAccountInfo, MonthlyReport } from '../types/mr.types';

try {
  localStorage.removeItem('eduaio_monthly_reports_storage');
} catch {
  // Ignore storage access errors
}

interface MonthlyReportState {
  reports: MonthlyReport[];
  defaultBankAccount: BankAccountInfo;
  setReports: (reports: MonthlyReport[]) => void;
  upsertReport: (report: MonthlyReport) => MonthlyReport;
  removeReport: (id: string) => void;
  setDefaultBankAccount: (bankAccount: BankAccountInfo) => void;
  resetReports: () => void;
}

export const useMonthlyReportStore = create<MonthlyReportState>()(
  (set, get) => ({
    reports: [],
    defaultBankAccount: { ...EMPTY_BANK_ACCOUNT },

    setReports: reports => {
      set({ reports });
    },

    upsertReport: report => {
      const existingIndex = get().reports.findIndex(
        item => item.id === report.id
      );

      if (existingIndex >= 0) {
        set(state => ({
          reports: state.reports.map(item =>
            item.id === report.id ? report : item
          ),
        }));
        return report;
      }

      set(state => ({
        reports: [report, ...state.reports],
      }));
      return report;
    },

    removeReport: id => {
      set(state => ({
        reports: state.reports.filter(item => item.id !== id),
      }));
    },

    setDefaultBankAccount: bankAccount => {
      set({
        defaultBankAccount: {
          bankBin: bankAccount.bankBin ?? '',
          bankShortName: bankAccount.bankShortName ?? '',
          accountNumber: bankAccount.accountNumber ?? '',
          accountName: bankAccount.accountName ?? '',
        },
      });
    },

    resetReports: () => {
      set({
        reports: [],
        defaultBankAccount: { ...EMPTY_BANK_ACCOUNT },
      });
    },
  })
);
