import './TeacherMonthlyReportScreen.css';

import {
  BankOutlined,
  CheckCircleOutlined,
  EditOutlined,
  EyeOutlined,
  PlusOutlined,
  SendOutlined,
  UnorderedListOutlined,
} from '@ant-design/icons';
import { Empty, Modal, Segmented, Select, Space } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { type Key, useMemo, useState } from 'react';
import { useNavigate } from 'react-router';

import AppButton from '@/components/AppButton/AppButton';
import AppCard from '@/components/AppCard/AppCard';
import AppMessage from '@/components/AppMessage/AppMessage';
import AppPage from '@/components/AppPage/AppPage';
import AppTable from '@/components/AppTable/AppTable';
import AppTag from '@/components/AppTag/AppTag';
import { useAuthStore } from '@/features/auth/stores/auth.store';
import { useTeacherClassStore } from '@/features/teachers/stores/teacherClass.store';
import { MOCK_CLASS_STUDENTS } from '@/mocks/teacher/class-students.mock';
import { cn } from '@/utils/cn';

import {
  BankQrConfigModal,
  ReportCardPreview,
  ReportEditorForm,
} from '../../components';
import {
  DEFAULT_MOCK_CLASSES,
  DEFAULT_MONTH,
  DEFAULT_SESSION_FEE,
  DEFAULT_TEACHER_NAME,
  HOMEWORK_STATUS_META,
  MONTH_OPTIONS,
  MonthlyReportPaths,
  REPORT_STATUS_META,
} from '../../constants';
import { monthlyReportSchema } from '../../schemas/monthlyReport.schemas';
import {
  useMarkMonthlyReportPaid,
  useSendMonthlyReports,
  useUpsertMonthlyReport,
} from '../../services/monthlyReport.services';
import { useMonthlyReportStore } from '../../stores/monthlyReport.store';
import type {
  BankAccountInfo,
  MonthlyReport,
  MonthlyReportStats,
} from '../../types/monthlyReport.types';
import { buildTransferNote, formatVnd } from '../../utils/vietQr.utils';

type ViewMode = 'editor' | 'list';

const TeacherMonthlyReportScreen = () => {
  const navigate = useNavigate();
  const currentUser = useAuthStore(state => state.user);
  const teacherClasses = useTeacherClassStore(state => state.classes);

  const reports = useMonthlyReportStore(state => state.reports);
  const defaultBankAccount = useMonthlyReportStore(
    state => state.defaultBankAccount
  );
  const updateDefaultBankAccount = useMonthlyReportStore(
    state => state.updateDefaultBankAccount
  );

  const upsertMutation = useUpsertMonthlyReport();
  const sendMutation = useSendMonthlyReports();
  const markPaidMutation = useMarkMonthlyReportPaid();

  const [selectedMonth, setSelectedMonth] = useState<string>(DEFAULT_MONTH);
  const [selectedClassId, setSelectedClassId] = useState<string>(
    DEFAULT_MOCK_CLASSES[0].id
  );
  const [viewMode, setViewMode] = useState<ViewMode>('editor');
  const [activeReportId, setActiveReportId] = useState<string | null>(null);
  const [draftOverrides, setDraftOverrides] = useState<
    Record<string, MonthlyReport>
  >({});
  const [selectedRowKeys, setSelectedRowKeys] = useState<Key[]>([]);
  const [bankModalOpen, setBankModalOpen] = useState<boolean>(false);

  const classOptions = useMemo(() => {
    const merged = [...DEFAULT_MOCK_CLASSES];
    const existingIds = new Set(merged.map(item => item.id));

    teacherClasses.forEach(item => {
      if (!existingIds.has(item.id)) {
        merged.push({ id: item.id, name: item.className });
      }
    });

    return merged.map(item => ({ value: item.id, label: item.name }));
  }, [teacherClasses]);

  const currentClassName = useMemo(() => {
    return (
      classOptions.find(item => item.value === selectedClassId)?.label ??
      'Lớp học'
    );
  }, [classOptions, selectedClassId]);

  const filteredReports = useMemo(() => {
    return reports.filter(
      report =>
        report.month === selectedMonth && report.classId === selectedClassId
    );
  }, [reports, selectedMonth, selectedClassId]);

  const stats = useMemo<MonthlyReportStats>(() => {
    return filteredReports.reduce(
      (acc, report) => {
        acc.total += 1;
        if (report.status === 'DRAFT') acc.draft += 1;
        if (report.status === 'SENT') acc.sent += 1;
        if (report.status === 'PAID') acc.paid += 1;
        return acc;
      },
      { total: 0, draft: 0, sent: 0, paid: 0 }
    );
  }, [filteredReports]);

  const resolvedActiveId = useMemo(() => {
    if (
      activeReportId &&
      filteredReports.some(item => item.id === activeReportId)
    ) {
      return activeReportId;
    }
    return filteredReports[0]?.id ?? null;
  }, [activeReportId, filteredReports]);

  const activeReport = useMemo<MonthlyReport | null>(() => {
    if (!resolvedActiveId) return null;
    if (draftOverrides[resolvedActiveId]) {
      return draftOverrides[resolvedActiveId];
    }
    return filteredReports.find(item => item.id === resolvedActiveId) ?? null;
  }, [resolvedActiveId, draftOverrides, filteredReports]);

  const handleDraftChange = (nextReport: MonthlyReport) => {
    setDraftOverrides(prev => ({
      ...prev,
      [nextReport.id]: nextReport,
    }));
  };

  const clearOverride = (id: string) => {
    setDraftOverrides(prev => {
      if (!(id in prev)) return prev;
      const next = { ...prev };
      delete next[id];
      return next;
    });
  };

  const validateReport = async (report: MonthlyReport): Promise<boolean> => {
    try {
      await monthlyReportSchema.validate(report, { abortEarly: true });
      return true;
    } catch (error) {
      const msg =
        error instanceof Error
          ? error.message
          : 'Vui lòng kiểm tra lại thông tin phiếu báo cáo';
      AppMessage.error(msg);
      return false;
    }
  };

  const handleSaveDraft = async () => {
    if (!activeReport) return;
    const isValid = await validateReport(activeReport);
    if (!isValid) return;

    const saved = await upsertMutation.mutateAsync({
      ...activeReport,
      id: activeReport.id,
    });
    clearOverride(saved.id);
    setActiveReportId(saved.id);
    AppMessage.success(
      `Đã lưu phiếu báo cáo của ${saved.studentName} (${saved.status === 'DRAFT' ? 'Bản nháp' : 'Đã cập nhật'})`
    );
  };

  const handleSendActiveReport = async () => {
    if (!activeReport) return;
    const isValid = await validateReport(activeReport);
    if (!isValid) return;

    const saved = await upsertMutation.mutateAsync({
      ...activeReport,
      id: activeReport.id,
      status: activeReport.status === 'PAID' ? 'PAID' : 'SENT',
      sentAt: activeReport.sentAt ?? new Date().toISOString(),
    });
    clearOverride(saved.id);
    setActiveReportId(saved.id);

    if (activeReport.status === 'PAID') {
      AppMessage.success(`Đã cập nhật phiếu của ${saved.studentName}`);
    } else {
      AppMessage.success(
        `Đã gửi phiếu báo cáo tháng ${selectedMonth} cho phụ huynh em ${saved.studentName}`
      );
    }
  };

  const handleGenerateClassReports = () => {
    const existingCodes = new Set(filteredReports.map(r => r.studentCode));
    const teacherName = currentUser?.fullName
      ? currentUser.fullName
      : DEFAULT_TEACHER_NAME;

    let createdCount = 0;
    let firstCreatedId: string | null = null;

    MOCK_CLASS_STUDENTS.forEach(student => {
      if (existingCodes.has(student.id)) return;
      const saved = useMonthlyReportStore.getState().upsertReport({
        month: selectedMonth,
        classId: selectedClassId,
        className: currentClassName,
        studentId: student.key,
        studentCode: student.id,
        studentName: student.name,
        parentName: `Phụ huynh em ${student.name}`,
        parentPhone: '',
        teacherName,
        algebraTags: [],
        algebraComment: '',
        geometryTags: [],
        geometryComment: '',
        homeworkStatus: 'COMPLETE',
        homeworkNote: HOMEWORK_STATUS_META.COMPLETE.defaultNote,
        sessionsCount: 8,
        tuitionAmount: 8 * DEFAULT_SESSION_FEE,
        transferNote: buildTransferNote(selectedMonth, student.name),
        bankAccount: { ...defaultBankAccount },
        status: 'DRAFT',
      });
      if (!firstCreatedId) firstCreatedId = saved.id;
      createdCount += 1;
    });

    if (createdCount > 0) {
      AppMessage.success(
        `Đã tạo ${createdCount} bản nháp báo cáo cho ${currentClassName}`
      );
      if (firstCreatedId) setActiveReportId(firstCreatedId);
    } else {
      AppMessage.info(
        'Lớp này đã có đủ danh sách phiếu báo cáo cho tháng chọn'
      );
    }
  };

  const handleSendSelectedReports = () => {
    const ids = selectedRowKeys.map(String);
    if (ids.length === 0) return;

    Modal.confirm({
      title: `Gửi ${ids.length} phiếu báo cáo đã chọn?`,
      content:
        'Sau khi gửi, phụ huynh có thể xem nhận xét học tập và quét mã VietQR đóng học phí ngay trên web.',
      okText: 'Gửi ngay',
      cancelText: 'Hủy',
      onOk: async () => {
        await sendMutation.mutateAsync(ids);
        setSelectedRowKeys([]);
        AppMessage.success(`Đã gửi ${ids.length} phiếu báo cáo cho phụ huynh`);
      },
    });
  };

  const handleSendSingleRow = async (record: MonthlyReport) => {
    await sendMutation.mutateAsync([record.id]);
    AppMessage.success(`Đã gửi báo cáo cho phụ huynh em ${record.studentName}`);
  };

  const handleMarkPaidRow = async (record: MonthlyReport) => {
    await markPaidMutation.mutateAsync(record.id);
    AppMessage.success(`Đã xác nhận em ${record.studentName} đã đóng học phí`);
  };

  const handleSaveDefaultBank = (
    account: BankAccountInfo,
    applyToDrafts: boolean
  ) => {
    updateDefaultBankAccount(account, applyToDrafts);
    if (applyToDrafts) {
      setDraftOverrides(prev => {
        const next: Record<string, MonthlyReport> = {};
        Object.entries(prev).forEach(([id, draft]) => {
          next[id] =
            draft.status === 'DRAFT'
              ? { ...draft, bankAccount: { ...account } }
              : draft;
        });
        return next;
      });
    }
    setBankModalOpen(false);
  };

  const columns: ColumnsType<MonthlyReport> = [
    {
      title: 'Học sinh',
      key: 'student',
      render: (_, record) => (
        <div>
          <div className="font-semibold text-slate-900">
            {record.studentName}
          </div>
          <div className="text-xs text-slate-500">
            Mã HS: {record.studentCode}
          </div>
        </div>
      ),
    },
    {
      title: 'Phụ huynh',
      key: 'parent',
      render: (_, record) => (
        <div>
          <div className="text-slate-800">{record.parentName}</div>
          <div className="text-xs text-slate-500">
            {record.parentPhone || 'Chưa có SĐT'}
          </div>
        </div>
      ),
    },
    {
      title: 'BTVN',
      dataIndex: 'homeworkStatus',
      key: 'homeworkStatus',
      render: (status: MonthlyReport['homeworkStatus']) => {
        const meta = HOMEWORK_STATUS_META[status];
        return <AppTag color={meta.tagColor}>{meta.label}</AppTag>;
      },
    },
    {
      title: 'Học phí',
      key: 'tuitionAmount',
      render: (_, record) => (
        <div>
          <div className="font-semibold text-slate-900">
            {formatVnd(record.tuitionAmount)}
          </div>
          <div className="text-xs text-slate-500">
            {record.sessionsCount} buổi
          </div>
        </div>
      ),
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: 'status',
      render: (status: MonthlyReport['status']) => {
        const meta = REPORT_STATUS_META[status];
        return <AppTag color={meta.tagColor}>{meta.label}</AppTag>;
      },
    },
    {
      title: 'Thao tác',
      key: 'actions',
      align: 'right',
      render: (_, record) => (
        <Space size={6}>
          <AppButton
            size="small"
            icon={<EditOutlined />}
            onClick={() => {
              setActiveReportId(record.id);
              setViewMode('editor');
            }}
          >
            Soạn / Xem
          </AppButton>

          {record.status === 'DRAFT' && (
            <AppButton
              size="small"
              type="primary"
              icon={<SendOutlined />}
              onClick={() => handleSendSingleRow(record)}
            >
              Gửi
            </AppButton>
          )}

          {record.status === 'SENT' && (
            <AppButton
              size="small"
              icon={<CheckCircleOutlined />}
              onClick={() => handleMarkPaidRow(record)}
            >
              Đã đóng
            </AppButton>
          )}
        </Space>
      ),
    },
  ];

  return (
    <AppPage
      titlePage="Báo cáo cuối tháng"
      hiddenBackPage
      breadcrumb={[{ title: 'Giáo viên' }, { title: 'Báo cáo cuối tháng' }]}
      actions={
        <Space wrap size={8}>
          <AppButton
            icon={<BankOutlined />}
            onClick={() => setBankModalOpen(true)}
          >
            Cài đặt TK ngân hàng
          </AppButton>
          <AppButton
            icon={<EyeOutlined />}
            onClick={() => navigate(MonthlyReportPaths.PARENT_REPORT)}
          >
            Góc nhìn Phụ huynh
          </AppButton>
        </Space>
      }
    >
      <div className="teacher-monthly-report">
        <div className="teacher-monthly-report__toolbar">
          <div className="teacher-monthly-report__filters">
            <Select
              value={selectedMonth}
              options={MONTH_OPTIONS}
              onChange={value => {
                setSelectedMonth(value);
                setSelectedRowKeys([]);
              }}
              className="w-44"
            />
            <Select
              value={selectedClassId}
              options={classOptions}
              onChange={value => {
                setSelectedClassId(value);
                setSelectedRowKeys([]);
              }}
              className="w-48"
            />
            <AppButton
              icon={<PlusOutlined />}
              onClick={handleGenerateClassReports}
            >
              Tạo bản nháp cho lớp
            </AppButton>
          </div>

          <Segmented<ViewMode>
            value={viewMode}
            onChange={setViewMode}
            options={[
              {
                value: 'editor',
                label: (
                  <span className="inline-flex items-center gap-1.5">
                    <EditOutlined />
                    Soạn &amp; Xem trước
                  </span>
                ),
              },
              {
                value: 'list',
                label: (
                  <span className="inline-flex items-center gap-1.5">
                    <UnorderedListOutlined />
                    Danh sách lớp ({stats.total})
                  </span>
                ),
              },
            ]}
          />
        </div>

        {filteredReports.length === 0 ? (
          <AppCard>
            <Empty
              description={`Chưa có phiếu báo cáo nào cho ${currentClassName} trong ${selectedMonth}`}
            >
              <AppButton
                type="primary"
                icon={<PlusOutlined />}
                onClick={handleGenerateClassReports}
              >
                Khởi tạo danh sách báo cáo mẫu
              </AppButton>
            </Empty>
          </AppCard>
        ) : viewMode === 'editor' ? (
          <>
            <div className="teacher-monthly-report__student-strip">
              <span className="mr-1 text-xs font-semibold text-slate-500 uppercase">
                Học sinh:
              </span>
              {filteredReports.map(report => {
                const isActive = report.id === resolvedActiveId;
                const statusMeta = REPORT_STATUS_META[report.status];
                return (
                  <button
                    key={report.id}
                    type="button"
                    className={cn(
                      'teacher-monthly-report__student-pill',
                      isActive && 'teacher-monthly-report__student-pill--active'
                    )}
                    onClick={() => setActiveReportId(report.id)}
                  >
                    <span
                      className="teacher-monthly-report__status-dot"
                      style={{ backgroundColor: statusMeta.dotColor }}
                    />
                    <span>{report.studentName}</span>
                  </button>
                );
              })}
            </div>

            {activeReport && (
              <div className="teacher-monthly-report__split">
                <ReportEditorForm
                  report={activeReport}
                  saving={upsertMutation.isPending}
                  sending={upsertMutation.isPending || sendMutation.isPending}
                  onChange={handleDraftChange}
                  onSaveDraft={handleSaveDraft}
                  onSend={handleSendActiveReport}
                />

                <div className="teacher-monthly-report__preview-col">
                  <ReportCardPreview report={activeReport} showExportActions />
                </div>
              </div>
            )}
          </>
        ) : (
          <>
            <div className="teacher-monthly-report__stats">
              <div className="teacher-monthly-report__stat-card">
                <span className="teacher-monthly-report__stat-label">
                  Tổng học sinh
                </span>
                <span className="teacher-monthly-report__stat-value">
                  {stats.total}
                </span>
              </div>

              <div className="teacher-monthly-report__stat-card">
                <span className="teacher-monthly-report__stat-label">
                  Bản nháp
                </span>
                <span className="teacher-monthly-report__stat-value teacher-monthly-report__stat-value--draft">
                  {stats.draft}
                </span>
              </div>

              <div className="teacher-monthly-report__stat-card">
                <span className="teacher-monthly-report__stat-label">
                  Đã gửi phụ huynh
                </span>
                <span className="teacher-monthly-report__stat-value teacher-monthly-report__stat-value--sent">
                  {stats.sent}
                </span>
              </div>

              <div className="teacher-monthly-report__stat-card">
                <span className="teacher-monthly-report__stat-label">
                  Đã đóng học phí
                </span>
                <span className="teacher-monthly-report__stat-value teacher-monthly-report__stat-value--paid">
                  {stats.paid}
                </span>
              </div>
            </div>

            <AppTable<MonthlyReport>
              rowKey="id"
              dataSource={filteredReports}
              columns={columns}
              pagination={false}
              rowSelection={{
                selectedRowKeys,
                onChange: setSelectedRowKeys,
              }}
              header={
                <div className="teacher-monthly-report__table-header">
                  <span className="font-semibold text-slate-900">
                    Danh sách báo cáo {currentClassName}
                  </span>

                  <AppButton
                    type="primary"
                    icon={<SendOutlined />}
                    disabled={selectedRowKeys.length === 0}
                    loading={sendMutation.isPending}
                    onClick={handleSendSelectedReports}
                  >
                    Gửi hàng loạt ({selectedRowKeys.length})
                  </AppButton>
                </div>
              }
            />
          </>
        )}
      </div>

      <BankQrConfigModal
        key={bankModalOpen ? 'bank-modal-open' : 'bank-modal-closed'}
        open={bankModalOpen}
        initialAccount={defaultBankAccount}
        onCancel={() => setBankModalOpen(false)}
        onSave={handleSaveDefaultBank}
      />
    </AppPage>
  );
};

export default TeacherMonthlyReportScreen;
