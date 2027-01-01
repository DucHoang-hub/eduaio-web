import './TeacherMonthlyReportScreen.css';

import {
  BankOutlined,
  CheckCircleOutlined,
  DeleteOutlined,
  EditOutlined,
  EyeOutlined,
  PlusOutlined,
  SendOutlined,
  UnorderedListOutlined,
} from '@ant-design/icons';
import {
  Alert,
  Empty,
  Modal,
  Popconfirm,
  Segmented,
  Select,
  Space,
  Spin,
} from 'antd';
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
import { TeacherPaths } from '@/features/teachers/constants';
import {
  useGetClasses,
  useGetClassStudents,
} from '@/features/teachers/services/teacher.services';
import { cn } from '@/utils/cn';

import {
  BankQrConfigModal,
  ReportCardPreview,
  ReportEditorForm,
} from '../../components';
import {
  DEFAULT_MONTH,
  DEFAULT_SESSION_FEE,
  EMPTY_BANK_ACCOUNT,
  HOMEWORK_STATUS_META,
  MONTH_OPTIONS,
  MonthlyReportPaths,
  REPORT_STATUS_META,
} from '../../constants';
import { getMonthlyReportApiErrorMessage } from '../../helpers/monthlyReport.helpers';
import { monthlyReportSchema } from '../../schemas/monthlyReport.schemas';
import {
  useDeleteMonthlyReport,
  useGetBankConfig,
  useGetMonthlyReports,
  useMarkMonthlyReportPaid,
  useSendMonthlyReports,
  useUpdateBankConfig,
  useUpsertMonthlyReport,
} from '../../services/monthlyReport.services';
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

  const { data: apiClasses = [], isLoading: isLoadingClasses } =
    useGetClasses();

  const [selectedMonth, setSelectedMonth] = useState<string>(DEFAULT_MONTH);
  const [selectedClassIdState, setSelectedClassIdState] = useState<string>('');
  const [viewMode, setViewMode] = useState<ViewMode>('editor');
  const [activeReportId, setActiveReportId] = useState<string | null>(null);
  const [draftOverrides, setDraftOverrides] = useState<
    Record<string, MonthlyReport>
  >({});
  const [selectedRowKeys, setSelectedRowKeys] = useState<Key[]>([]);
  const [bankModalOpen, setBankModalOpen] = useState<boolean>(false);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);

  const classOptions = useMemo(() => {
    return apiClasses.map(item => ({
      value: String(item.id),
      label: item.className,
    }));
  }, [apiClasses]);

  const selectedClassId = useMemo(() => {
    if (
      selectedClassIdState &&
      classOptions.some(item => item.value === selectedClassIdState)
    ) {
      return selectedClassIdState;
    }
    return classOptions[0]?.value ?? '';
  }, [selectedClassIdState, classOptions]);

  const currentClassName = useMemo(() => {
    return (
      classOptions.find(item => item.value === selectedClassId)?.label ?? ''
    );
  }, [classOptions, selectedClassId]);

  const {
    data: reports = [],
    isLoading: isLoadingReports,
    isError: isReportsError,
    error: reportsError,
    refetch: refetchReports,
  } = useGetMonthlyReports(
    {
      month: selectedMonth,
      classId: selectedClassId || undefined,
    },
    { enabled: Boolean(selectedClassId) }
  );

  const { data: classStudentsResult, isFetching: isFetchingStudents } =
    useGetClassStudents(
      {
        classId: selectedClassId,
        page: 1,
        perPage: 100,
      },
      { enabled: Boolean(selectedClassId) }
    );

  const classStudents = useMemo(
    () => classStudentsResult?.data ?? [],
    [classStudentsResult]
  );

  const { data: bankConfigData } = useGetBankConfig();
  const defaultBankAccount = bankConfigData ?? EMPTY_BANK_ACCOUNT;

  const upsertMutation = useUpsertMonthlyReport();
  const deleteMutation = useDeleteMonthlyReport();
  const sendMutation = useSendMonthlyReports();
  const markPaidMutation = useMarkMonthlyReportPaid();
  const updateBankConfigMutation = useUpdateBankConfig();

  const stats = useMemo<MonthlyReportStats>(() => {
    return reports.reduce(
      (acc, report) => {
        acc.total += 1;
        if (report.status === 'DRAFT') acc.draft += 1;
        if (report.status === 'SENT') acc.sent += 1;
        if (report.status === 'PAID') acc.paid += 1;
        return acc;
      },
      { total: 0, draft: 0, sent: 0, paid: 0 }
    );
  }, [reports]);

  const resolvedActiveId = useMemo(() => {
    if (activeReportId && reports.some(item => item.id === activeReportId)) {
      return activeReportId;
    }
    return reports[0]?.id ?? null;
  }, [activeReportId, reports]);

  const activeReport = useMemo<MonthlyReport | null>(() => {
    if (!resolvedActiveId) return null;
    if (draftOverrides[resolvedActiveId]) {
      return draftOverrides[resolvedActiveId];
    }
    return reports.find(item => item.id === resolvedActiveId) ?? null;
  }, [resolvedActiveId, draftOverrides, reports]);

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

    try {
      const saved = await upsertMutation.mutateAsync({
        ...activeReport,
        id: activeReport.id,
      });
      clearOverride(saved.id);
      setActiveReportId(saved.id);
      AppMessage.success(
        `Đã lưu phiếu báo cáo của ${saved.studentName} (${saved.status === 'DRAFT' ? 'Bản nháp' : 'Đã cập nhật'})`
      );
    } catch (error) {
      AppMessage.error(
        getMonthlyReportApiErrorMessage(
          error,
          'Không thể lưu phiếu báo cáo. Vui lòng thử lại!'
        )
      );
    }
  };

  const handleSendActiveReport = async () => {
    if (!activeReport) return;
    const isValid = await validateReport(activeReport);
    if (!isValid) return;

    try {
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
    } catch (error) {
      AppMessage.error(
        getMonthlyReportApiErrorMessage(
          error,
          'Không thể gửi phiếu báo cáo. Vui lòng thử lại!'
        )
      );
    }
  };

  const handleGenerateClassReports = async () => {
    if (!selectedClassId || isGenerating) return;
    if (classStudents.length === 0) {
      AppMessage.info('Lớp học này chưa có học sinh nào để tạo báo cáo.');
      return;
    }

    const existingCodes = new Set(reports.map(r => r.studentCode));
    const teacherName = currentUser?.fullName || currentUser?.username || '';
    const studentsToCreate = classStudents.filter(
      student => !existingCodes.has(student.studentId)
    );

    if (studentsToCreate.length === 0) {
      AppMessage.info(
        'Lớp này đã có đủ danh sách phiếu báo cáo cho tháng chọn.'
      );
      return;
    }

    setIsGenerating(true);
    let createdCount = 0;
    let firstCreatedId: string | null = null;
    let lastError: unknown = null;

    try {
      for (const student of studentsToCreate) {
        try {
          const saved = await upsertMutation.mutateAsync({
            month: selectedMonth,
            classId: selectedClassId,
            className: currentClassName,
            studentId: student.idStudent || student.studentId,
            studentCode: student.studentId,
            studentName: student.name,
            parentName: `Phụ huynh em ${student.name}`,
            parentPhone: student.phone ?? '',
            parentEmail: student.email || undefined,
            teacherName,
            algebraTags: [],
            algebraComment: '',
            geometryTags: [],
            geometryComment: '',
            homeworkStatus: 'COMPLETE',
            homeworkNote: HOMEWORK_STATUS_META.COMPLETE.defaultNote,
            sessionsCount: 0,
            tuitionAmount: 0 * DEFAULT_SESSION_FEE,
            transferNote: buildTransferNote(selectedMonth, student.name),
            bankAccount: { ...defaultBankAccount },
            status: 'DRAFT',
          });
          if (!firstCreatedId) firstCreatedId = saved.id;
          createdCount += 1;
        } catch (error) {
          lastError = error;
        }
      }

      if (createdCount > 0) {
        AppMessage.success(
          `Đã tạo ${createdCount} bản nháp báo cáo cho ${currentClassName}`
        );
        if (firstCreatedId) setActiveReportId(firstCreatedId);
      }
      if (lastError) {
        AppMessage.error(
          getMonthlyReportApiErrorMessage(
            lastError,
            'Một số bản nháp báo cáo không thể khởi tạo.'
          )
        );
      }
    } finally {
      setIsGenerating(false);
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
        try {
          await sendMutation.mutateAsync(ids);
          setSelectedRowKeys([]);
          AppMessage.success(
            `Đã gửi ${ids.length} phiếu báo cáo cho phụ huynh`
          );
        } catch (error) {
          AppMessage.error(
            getMonthlyReportApiErrorMessage(
              error,
              'Không thể gửi các phiếu báo cáo đã chọn!'
            )
          );
        }
      },
    });
  };

  const handleSendSingleRow = async (record: MonthlyReport) => {
    try {
      await sendMutation.mutateAsync([record.id]);
      AppMessage.success(
        `Đã gửi báo cáo cho phụ huynh em ${record.studentName}`
      );
    } catch (error) {
      AppMessage.error(
        getMonthlyReportApiErrorMessage(
          error,
          'Không thể gửi báo cáo cho phụ huynh!'
        )
      );
    }
  };

  const handleMarkPaidRow = async (record: MonthlyReport) => {
    try {
      await markPaidMutation.mutateAsync(record.id);
      AppMessage.success(
        `Đã xác nhận em ${record.studentName} đã đóng học phí`
      );
    } catch (error) {
      AppMessage.error(
        getMonthlyReportApiErrorMessage(
          error,
          'Không thể cập nhật trạng thái đóng học phí!'
        )
      );
    }
  };

  const handleDeleteRow = async (record: MonthlyReport) => {
    try {
      await deleteMutation.mutateAsync(record.id);
      clearOverride(record.id);
      setSelectedRowKeys(prev => prev.filter(key => String(key) !== record.id));
      AppMessage.success(`Đã xóa phiếu báo cáo của ${record.studentName}`);
    } catch (error) {
      AppMessage.error(
        getMonthlyReportApiErrorMessage(error, 'Không thể xóa phiếu báo cáo!')
      );
    }
  };

  const handleSaveDefaultBank = async (
    account: BankAccountInfo,
    applyToDrafts: boolean
  ) => {
    try {
      await updateBankConfigMutation.mutateAsync({
        bankBin: account.bankBin,
        bankShortName: account.bankShortName,
        accountNumber: account.accountNumber,
        accountName: account.accountName,
      });
      if (applyToDrafts) {
        const draftReports = reports.filter(item => item.status === 'DRAFT');
        for (const draft of draftReports) {
          await upsertMutation.mutateAsync({
            ...draft,
            id: draft.id,
            bankAccount: { ...account },
          });
        }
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
      AppMessage.success('Đã cập nhật thông tin tài khoản VietQR mặc định');
      setBankModalOpen(false);
    } catch (error) {
      AppMessage.error(
        getMonthlyReportApiErrorMessage(
          error,
          'Không thể lưu cấu hình tài khoản ngân hàng!'
        )
      );
    }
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
              loading={sendMutation.isPending}
              onClick={() => handleSendSingleRow(record)}
            >
              Gửi
            </AppButton>
          )}

          {record.status === 'SENT' && (
            <AppButton
              size="small"
              icon={<CheckCircleOutlined />}
              loading={markPaidMutation.isPending}
              onClick={() => handleMarkPaidRow(record)}
            >
              Đã đóng
            </AppButton>
          )}

          {record.status === 'DRAFT' && (
            <Popconfirm
              title="Xóa phiếu báo cáo?"
              description="Bạn có chắc chắn muốn xóa bản nháp báo cáo này không?"
              okText="Xóa"
              cancelText="Hủy"
              okButtonProps={{ danger: true }}
              onConfirm={() => handleDeleteRow(record)}
            >
              <AppButton
                size="small"
                danger
                icon={<DeleteOutlined />}
                loading={deleteMutation.isPending}
                aria-label="Xóa phiếu báo cáo"
              />
            </Popconfirm>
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
        {isLoadingClasses ? (
          <AppCard>
            <div className="flex h-48 items-center justify-center">
              <Spin size="large" />
            </div>
          </AppCard>
        ) : classOptions.length === 0 ? (
          <AppCard>
            <Empty description="Bạn chưa có lớp học nào. Hãy tạo lớp học trước khi lập báo cáo cuối tháng.">
              <AppButton
                type="primary"
                icon={<PlusOutlined />}
                onClick={() => navigate(TeacherPaths.CREATE_CLASS)}
              >
                Tạo lớp học mới
              </AppButton>
            </Empty>
          </AppCard>
        ) : (
          <>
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
                  value={selectedClassId || undefined}
                  options={classOptions}
                  placeholder="Chọn lớp học"
                  onChange={value => {
                    setSelectedClassIdState(value);
                    setSelectedRowKeys([]);
                  }}
                  className="w-48"
                />
                <AppButton
                  icon={<PlusOutlined />}
                  loading={isGenerating || isFetchingStudents}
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

            {isReportsError && (
              <Alert
                type="error"
                showIcon
                message="Không thể tải danh sách báo cáo cuối tháng"
                description={getMonthlyReportApiErrorMessage(
                  reportsError,
                  'Vui lòng kiểm tra kết nối máy chủ và thử lại.'
                )}
                action={
                  <AppButton size="small" onClick={() => refetchReports()}>
                    Thử lại
                  </AppButton>
                }
              />
            )}

            {isLoadingReports ? (
              <AppCard>
                <div className="flex h-48 items-center justify-center">
                  <Spin size="large" />
                </div>
              </AppCard>
            ) : reports.length === 0 ? (
              <AppCard>
                <Empty
                  description={
                    classStudents.length === 0
                      ? `Lớp ${currentClassName} chưa có học sinh nào để lập báo cáo trong ${selectedMonth}`
                      : `Chưa có phiếu báo cáo nào cho ${currentClassName} trong ${selectedMonth}`
                  }
                >
                  {classStudents.length > 0 && (
                    <AppButton
                      type="primary"
                      icon={<PlusOutlined />}
                      loading={isGenerating}
                      onClick={handleGenerateClassReports}
                    >
                      Tạo bản nháp cho lớp
                    </AppButton>
                  )}
                </Empty>
              </AppCard>
            ) : viewMode === 'editor' ? (
              <>
                <div className="teacher-monthly-report__student-strip">
                  <span className="mr-1 text-xs font-semibold text-slate-500 uppercase">
                    Học sinh:
                  </span>
                  {reports.map(report => {
                    const isActive = report.id === resolvedActiveId;
                    const statusMeta = REPORT_STATUS_META[report.status];
                    return (
                      <button
                        key={report.id}
                        type="button"
                        className={cn(
                          'teacher-monthly-report__student-pill',
                          isActive &&
                            'teacher-monthly-report__student-pill--active'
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
                      sending={
                        upsertMutation.isPending || sendMutation.isPending
                      }
                      onChange={handleDraftChange}
                      onSaveDraft={handleSaveDraft}
                      onSend={handleSendActiveReport}
                    />

                    <div className="teacher-monthly-report__preview-col">
                      <ReportCardPreview
                        report={activeReport}
                        showExportActions
                      />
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
                  dataSource={reports}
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
          </>
        )}
      </div>

      <BankQrConfigModal
        key={bankModalOpen ? 'bank-modal-open' : 'bank-modal-closed'}
        open={bankModalOpen}
        initialAccount={defaultBankAccount}
        saving={updateBankConfigMutation.isPending}
        onCancel={() => setBankModalOpen(false)}
        onSave={handleSaveDefaultBank}
      />
    </AppPage>
  );
};

export default TeacherMonthlyReportScreen;
