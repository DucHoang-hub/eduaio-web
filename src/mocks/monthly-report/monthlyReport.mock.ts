import type MockAdapter from 'axios-mock-adapter';

import { MonthlyReportEndpoints } from '@/features/monthly-report/constants/monthlyReport.endpoints';
import type {
  MarkMonthlyReportPaidRequest,
  MonthlyReport,
  SendMonthlyReportsRequest,
  UpsertMonthlyReportPayload,
} from '@/features/monthly-report/types/monthlyReport.types';

let mockReports: MonthlyReport[] = [];

export const registerMonthlyReportMock = (mock: MockAdapter) => {
  mock.onGet(MonthlyReportEndpoints.GET_REPORTS).reply(config => {
    const params = (config.params ?? {}) as {
      month?: string;
      classId?: string;
      class_id?: string;
      status?: string;
    };
    const { month, status } = params;
    const classId = params.classId ?? params.class_id;

    const reports = mockReports.filter(item => {
      if (month && item.month !== month) return false;
      if (classId && item.classId !== classId) return false;
      if (status && item.status !== status) return false;
      return true;
    });

    return [
      200,
      {
        code: 'SUCCESS',
        message: 'OK',
        data: reports,
      },
    ];
  });

  mock.onPost(MonthlyReportEndpoints.UPSERT_REPORT).reply(config => {
    const body = (
      config.data ? JSON.parse(config.data) : {}
    ) as UpsertMonthlyReportPayload;
    const now = new Date().toISOString();

    const existingIndex = body.id
      ? mockReports.findIndex(item => item.id === body.id)
      : mockReports.findIndex(
          item =>
            item.month === body.month &&
            item.classId === body.classId &&
            item.studentCode === body.studentCode
        );

    let saved: MonthlyReport;
    if (existingIndex >= 0) {
      const existing = mockReports[existingIndex];
      saved = {
        ...existing,
        ...body,
        id: existing.id,
        updatedAt: now,
      };
      mockReports = mockReports.map(item =>
        item.id === existing.id ? saved : item
      );
    } else {
      saved = {
        ...body,
        id: body.id || `report-${body.month}-${body.studentCode}-${Date.now()}`,
        updatedAt: now,
      };
      mockReports = [saved, ...mockReports];
    }

    return [
      200,
      {
        code: 'SUCCESS',
        message: 'OK',
        data: saved,
      },
    ];
  });

  mock.onPost(MonthlyReportEndpoints.SEND_REPORTS).reply(config => {
    const body = (
      config.data ? JSON.parse(config.data) : { ids: [] }
    ) as SendMonthlyReportsRequest;
    const idSet = new Set(Array.isArray(body.ids) ? body.ids : []);
    const now = new Date().toISOString();
    const updated: MonthlyReport[] = [];

    mockReports = mockReports.map(item => {
      if (!idSet.has(item.id)) return item;
      const next: MonthlyReport = {
        ...item,
        status: item.status === 'PAID' ? 'PAID' : 'SENT',
        sentAt: item.sentAt ?? now,
        updatedAt: now,
      };
      updated.push(next);
      return next;
    });

    return [
      200,
      {
        code: 'SUCCESS',
        message: 'OK',
        data: updated,
      },
    ];
  });

  mock.onPost(MonthlyReportEndpoints.MARK_PAID).reply(config => {
    const body = (
      config.data ? JSON.parse(config.data) : {}
    ) as MarkMonthlyReportPaidRequest;

    const existing = body.id
      ? mockReports.find(item => item.id === body.id)
      : undefined;

    if (!existing) {
      return [
        404,
        {
          code: 'NOT_FOUND',
          message: 'Không tìm thấy phiếu báo cáo',
          data: null,
        },
      ];
    }

    const now = new Date().toISOString();
    const updated: MonthlyReport = {
      ...existing,
      status: 'PAID',
      sentAt: existing.sentAt ?? now,
      paidAt: now,
      updatedAt: now,
    };
    mockReports = mockReports.map(item =>
      item.id === existing.id ? updated : item
    );

    return [
      200,
      {
        code: 'SUCCESS',
        message: 'OK',
        data: updated,
      },
    ];
  });
};
