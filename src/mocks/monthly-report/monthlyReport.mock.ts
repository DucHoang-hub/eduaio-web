import type MockAdapter from 'axios-mock-adapter';

import { MonthlyReportEndpoints } from '@/features/monthly-report/constants/monthlyReport.endpoints';
import { useMonthlyReportStore } from '@/features/monthly-report/stores/monthlyReport.store';
import type {
  MarkMonthlyReportPaidRequest,
  SendMonthlyReportsRequest,
  UpsertMonthlyReportPayload,
} from '@/features/monthly-report/types/monthlyReport.types';

export const registerMonthlyReportMock = (mock: MockAdapter) => {
  mock.onGet(MonthlyReportEndpoints.GET_REPORTS).reply(config => {
    const { month, classId, status } = (config.params ?? {}) as {
      month?: string;
      classId?: string;
      status?: string;
    };

    const reports = useMonthlyReportStore.getState().reports.filter(item => {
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

    const saved = useMonthlyReportStore.getState().upsertReport(body);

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

    const updated = useMonthlyReportStore
      .getState()
      .sendReports(Array.isArray(body.ids) ? body.ids : []);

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

    const updated = body.id
      ? useMonthlyReportStore.getState().markReportPaid(body.id)
      : null;

    if (!updated) {
      return [
        404,
        {
          code: 'NOT_FOUND',
          message: 'Không tìm thấy phiếu báo cáo',
          data: null,
        },
      ];
    }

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
