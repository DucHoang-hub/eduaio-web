import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { EMPTY_BANK_ACCOUNT } from '../constants/monthlyReport.constants';
import type {
  BankAccountInfo,
  MonthlyReport,
} from '../types/monthlyReport.types';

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
  persist(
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
    }),
    {
      name: 'eduaio_monthly_reports_storage',
      partialize: state => ({
        defaultBankAccount: state.defaultBankAccount,
      }),
      storage: createJSONStorage(() => localStorage),
    }
  )
);
