import './ParentMonthlyReportScreen.css';

import { ArrowLeftOutlined, CheckCircleOutlined } from '@ant-design/icons';
import { Alert, Empty, Popconfirm, Segmented, Select, Spin } from 'antd';
import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router';

import AppButton from '@/components/AppButton/AppButton';
import AppCard from '@/components/AppCard/AppCard';
import AppMessage from '@/components/AppMessage/AppMessage';
import AppPage from '@/components/AppPage/AppPage';
import AppTag from '@/components/AppTag/AppTag';
import { useAuthStore } from '@/features/auth/stores/auth.store';
import { cn } from '@/utils/cn';

import { ReportCardPreview } from '../../components';
import {
  HOMEWORK_STATUS_META,
  MonthlyReportPaths,
  REPORT_STATUS_META,
} from '../../constants';
import { getMonthlyReportApiErrorMessage } from '../../helpers/monthlyReport.helpers';
import {
  useGetMonthlyReports,
  useMarkMonthlyReportPaid,
} from '../../services/monthlyReport.services';
import { formatMonthLabel, formatVnd } from '../../utils/vietQr.utils';

type PaymentFilter = 'ALL' | 'SENT' | 'PAID';

const ParentMonthlyReportScreen = () => {
  const navigate = useNavigate();
  const role = useAuthStore(state => state.role);
  const {
    data: reports = [],
    isLoading,
    isError,
    error,
    refetch,
  } = useGetMonthlyReports();
  const markPaidMutation = useMarkMonthlyReportPaid();

  const [selectedStudentCode, setSelectedStudentCode] = useState<string>('ALL');
  const [paymentFilter, setPaymentFilter] = useState<PaymentFilter>('ALL');
  const [selectedReportId, setSelectedReportId] = useState<string | null>(null);

  const visibleReports = useMemo(() => {
    return reports
      .filter(report => report.status === 'SENT' || report.status === 'PAID')
      .sort((a, b) => {
        if (a.month !== b.month) return b.month.localeCompare(a.month);
        return (b.sentAt ?? b.updatedAt).localeCompare(a.sentAt ?? a.updatedAt);
      });
  }, [reports]);

  const studentOptions = useMemo(() => {
    const map = new Map<string, string>();
    visibleReports.forEach(report => {
      map.set(report.studentCode, report.studentName);
    });
    return [
      { value: 'ALL', label: 'Tất cả học sinh' },
      ...Array.from(map.entries()).map(([code, name]) => ({
        value: code,
        label: `${name} (${code})`,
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

  const handleConfirmPaid = async () => {
    if (!activeReport) return;
    try {
      await markPaidMutation.mutateAsync(activeReport.id);
      AppMessage.success(
        `Đã xác nhận thanh toán học phí tháng ${formatMonthLabel(activeReport.month)} cho em ${activeReport.studentName}`
      );
    } catch (err) {
      AppMessage.error(
        getMonthlyReportApiErrorMessage(
          err,
          'Không thể xác nhận thanh toán học phí!'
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
        role !== 'PARENT' ? (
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
              { value: 'PAID', label: 'Đã thanh toán' },
            ]}
          />
        </div>

        {isError && (
          <Alert
            type="error"
            showIcon
            message="Không thể tải danh sách báo cáo học tập"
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
                        {report.status === 'PAID'
                          ? 'Đã thanh toán'
                          : 'Chờ thanh toán'}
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
                        BTVN: {hwMeta.label}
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
              <ReportCardPreview
                report={activeReport}
                title={`Phiếu tháng ${formatMonthLabel(activeReport.month)}`}
                showExportActions
                extraActions={
                  activeReport.status === 'SENT' ? (
                    <Popconfirm
                      title="Xác nhận đã chuyển khoản?"
                      description="Trạng thái phiếu sẽ chuyển sang Đã đóng học phí để giáo viên đối soát."
                      okText="Xác nhận"
                      cancelText="Hủy"
                      onConfirm={handleConfirmPaid}
                    >
                      <AppButton
                        type="primary"
                        icon={<CheckCircleOutlined />}
                        loading={markPaidMutation.isPending}
                      >
                        Xác nhận đã chuyển khoản
                      </AppButton>
                    </Popconfirm>
                  ) : (
                    <AppTag color="success" icon={<CheckCircleOutlined />}>
                      Đã hoàn thành học phí
                    </AppTag>
                  )
                }
              />
            )}
          </div>
        )}
      </div>
    </AppPage>
  );
};

export default ParentMonthlyReportScreen;
