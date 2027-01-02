import {
  ArrowLeftOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
} from '@ant-design/icons';
import { Alert, Empty, Segmented, Select, Spin } from 'antd';
import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router';

import AppButton from '@/components/AppButton/AppButton';
import AppCard from '@/components/AppCard/AppCard';
import AppMessage from '@/components/AppMessage/AppMessage';
import AppPage from '@/components/AppPage/AppPage';
import AppTag from '@/components/AppTag/AppTag';
import { useAuthStore } from '@/features/auth/stores/auth.store';
import { cn } from '@/utils/cn';

import { PayModal, ReportPreview } from '../components';
import {
  HOMEWORK_STATUS_META,
  MonthlyReportPaths,
  REPORT_STATUS_META,
} from '../constants';
import {
  getMonthlyReportApiErrorMessage,
  groupSessionsByHomework,
} from '../helpers/mr.helpers';
import {
  useClaimMonthlyReportPayment,
  useGetMonthlyReports,
} from '../services/mr.services';
import type {
  MarkMonthlyReportPaidRequest,
  ReportStatus,
} from '../types/mr.types';
import { formatMonthLabel, formatVnd } from '../utils/qr.utils';

type PaymentFilter = 'ALL' | 'SENT' | 'PENDING_VERIFY' | 'PAID';

const getParentStatusLabel = (status: ReportStatus): string => {
  if (status === 'PAID') return 'Đã thanh toán';
  if (status === 'PENDING_VERIFY') return 'Chờ xác nhận';
  return 'Chờ thanh toán';
};

const ParentReport = () => {
  const navigate = useNavigate();
  const role = useAuthStore(state => state.role);
  const isParentRole = role === 'PARENT';

  const {
    data: reports = [],
    isLoading,
    isError,
    error,
    refetch,
  } = useGetMonthlyReports();
  const claimPaymentMutation = useClaimMonthlyReportPayment();

  const [selectedStudentCode, setSelectedStudentCode] = useState<string>('ALL');
  const [paymentFilter, setPaymentFilter] = useState<PaymentFilter>('ALL');
  const [selectedReportId, setSelectedReportId] = useState<string | null>(null);
  const [payModalOpen, setPayModalOpen] = useState<boolean>(false);

  const visibleReports = useMemo(() => {
    return reports
      .filter(
        report =>
          report.status === 'SENT' ||
          report.status === 'PENDING_VERIFY' ||
          report.status === 'PAID'
      )
      .sort((a, b) => {
        if (a.month !== b.month) return b.month.localeCompare(a.month);
        return (b.sentAt ?? b.updatedAt).localeCompare(a.sentAt ?? a.updatedAt);
      });
  }, [reports]);

  const studentOptions = useMemo(() => {
    const map = new Map<string, { name: string; isTutorOnly: boolean }>();
    visibleReports.forEach(report => {
      const existing = map.get(report.studentCode);
      if (existing) {
        existing.isTutorOnly =
          existing.isTutorOnly && report.classType === 'TUTOR';
      } else {
        map.set(report.studentCode, {
          name: report.studentName,
          isTutorOnly: report.classType === 'TUTOR',
        });
      }
    });
    return [
      { value: 'ALL', label: 'Tất cả học sinh' },
      ...Array.from(map.entries()).map(([code, info]) => ({
        value: code,
        label: info.isTutorOnly ? info.name : `${info.name} (${code})`,
      })),
    ];
  }, [visibleReports]);

  const filteredReports = useMemo(() => {
    return visibleReports.filter(report => {
      if (
        selectedStudentCode !== 'ALL' &&
        report.studentCode !== selectedStudentCode
      ) {
        return false;
      }
      if (paymentFilter !== 'ALL' && report.status !== paymentFilter) {
        return false;
      }
      return true;
    });
  }, [visibleReports, selectedStudentCode, paymentFilter]);

  const activeReport = useMemo(() => {
    if (
      selectedReportId &&
      filteredReports.some(item => item.id === selectedReportId)
    ) {
      return filteredReports.find(item => item.id === selectedReportId) ?? null;
    }
    return filteredReports[0] ?? null;
  }, [selectedReportId, filteredReports]);

  const handleClaimPayment = async (payload: MarkMonthlyReportPaidRequest) => {
    if (!activeReport || !isParentRole) return;
    try {
      await claimPaymentMutation.mutateAsync({
        id: payload.id,
        paidAmount: payload.paidAmount,
        paymentMethod: payload.paymentMethod,
        transactionRef: payload.transactionRef,
        paymentNote: payload.paymentNote,
      });
      setPayModalOpen(false);
      AppMessage.success(
        `Đã gửi báo chuyển khoản học phí tháng ${formatMonthLabel(activeReport.month)}. Đang chờ giáo viên xác nhận!`
      );
    } catch (err) {
      AppMessage.error(
        getMonthlyReportApiErrorMessage(
          err,
          'Không thể gửi báo đã chuyển khoản!'
        )
      );
    }
  };

  return (
    <AppPage
      titlePage="Báo cáo học tập & Học phí"
      hiddenBackPage
      breadcrumb={[
        { title: 'Phụ huynh' },
        { title: 'Báo cáo học tập & Học phí' },
      ]}
      actions={
        !isParentRole ? (
          <AppButton
            icon={<ArrowLeftOutlined />}
            onClick={() => navigate(MonthlyReportPaths.TEACHER_REPORT)}
          >
            Quay lại màn Giáo viên
          </AppButton>
        ) : undefined
      }
    >
      <div className="parent-monthly-report">
        {!isParentRole && (
          <Alert
            type="info"
            showIcon
            title="Đang xem ở góc nhìn Phụ huynh (chỉ xem)"
          />
        )}

        <div className="parent-monthly-report__filters">
          <Select
            value={selectedStudentCode}
            options={studentOptions}
            onChange={setSelectedStudentCode}
            className="w-60"
          />

          <Segmented<PaymentFilter>
            value={paymentFilter}
            onChange={setPaymentFilter}
            options={[
              { value: 'ALL', label: 'Tất cả' },
              { value: 'SENT', label: 'Chờ thanh toán' },
              { value: 'PENDING_VERIFY', label: 'Chờ xác nhận' },
              { value: 'PAID', label: 'Đã thanh toán' },
            ]}
          />
        </div>

        {isError && (
          <Alert
            type="error"
            showIcon
            title="Không thể tải danh sách báo cáo học tập"
            description={getMonthlyReportApiErrorMessage(
              error,
              'Vui lòng kiểm tra kết nối máy chủ và thử lại.'
            )}
            action={
              <AppButton size="small" onClick={() => refetch()}>
                Thử lại
              </AppButton>
            }
          />
        )}

        {isLoading ? (
          <AppCard>
            <div className="flex h-48 items-center justify-center">
              <Spin size="large" />
            </div>
          </AppCard>
        ) : filteredReports.length === 0 ? (
          <AppCard>
            <Empty description="Hiện chưa có phiếu báo cáo nào được giáo viên gửi" />
          </AppCard>
        ) : (
          <div className="parent-monthly-report__grid">
            <div className="parent-monthly-report__list">
              {filteredReports.map(report => {
                const isActive = report.id === activeReport?.id;
                const statusMeta = REPORT_STATUS_META[report.status];
                const hwMeta = HOMEWORK_STATUS_META[report.homeworkStatus];
                const sessions = report.homeworkSessions ?? [];
                const grouped = groupSessionsByHomework(sessions);
                const hwLabel =
                  sessions.length > 0
                    ? `BTVN: ${grouped.COMPLETE.length} đủ${grouped.INCOMPLETE.length > 0 ? ` / ${grouped.INCOMPLETE.length} thiếu` : ''}${grouped.NOT_DONE.length > 0 ? ` / ${grouped.NOT_DONE.length} chưa làm` : ''}`
                    : `BTVN: ${hwMeta.label}`;

                return (
                  <button
                    key={report.id}
                    type="button"
                    className={cn(
                      'parent-monthly-report__item',
                      isActive && 'parent-monthly-report__item--active'
                    )}
                    onClick={() => setSelectedReportId(report.id)}
                  >
                    <div className="parent-monthly-report__item-top">
                      <span className="parent-monthly-report__item-month">
                        Tháng {formatMonthLabel(report.month)}
                      </span>
                      <AppTag color={statusMeta.tagColor} size="small">
                        {getParentStatusLabel(report.status)}
                      </AppTag>
                    </div>

                    <div>
                      <div className="parent-monthly-report__item-student">
                        {report.studentName}
                      </div>
                      <div className="parent-monthly-report__item-meta">
                        {report.className} • {report.teacherName}
                      </div>
                    </div>

                    <div className="parent-monthly-report__item-bottom">
                      <AppTag color={hwMeta.tagColor} size="small">
                        {hwLabel}
                      </AppTag>
                      <span className="parent-monthly-report__item-amount">
                        {formatVnd(report.tuitionAmount)}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {activeReport && (
              <div className="flex flex-col gap-3">
                {activeReport.rejectReason && (
                  <Alert
                    type="warning"
                    showIcon
                    title="Yêu cầu kiểm tra / bổ sung thông tin chuyển khoản"
                    description={activeReport.rejectReason}
                  />
                )}

                <ReportPreview
                  report={activeReport}
                  title={`Phiếu tháng ${formatMonthLabel(activeReport.month)}`}
                  showExportActions
                  extraActions={
                    activeReport.status === 'SENT' ? (
                      isParentRole ? (
                        <AppButton
                          type="primary"
                          icon={<CheckCircleOutlined />}
                          onClick={() => setPayModalOpen(true)}
                        >
                          Báo đã chuyển khoản
                        </AppButton>
                      ) : undefined
                    ) : activeReport.status === 'PENDING_VERIFY' ? (
                      <AppTag color="warning" icon={<ClockCircleOutlined />}>
                        Đang chờ giáo viên xác nhận
                      </AppTag>
                    ) : (
                      <AppTag color="success" icon={<CheckCircleOutlined />}>
                        Đã hoàn thành học phí
                      </AppTag>
                    )
                  }
                />
              </div>
            )}
          </div>
        )}
      </div>

      {isParentRole && (
        <PayModal
          key={
            payModalOpen && activeReport
              ? `parent-claim-${activeReport.id}`
              : 'parent-claim-closed'
          }
          open={payModalOpen && Boolean(activeReport)}
          report={activeReport}
          mode="parent_claim"
          saving={claimPaymentMutation.isPending}
          onCancel={() => setPayModalOpen(false)}
          onConfirm={handleClaimPayment}
        />
      )}
    </AppPage>
  );
};

export default ParentReport;
