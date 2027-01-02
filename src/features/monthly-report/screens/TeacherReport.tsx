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
import { WorkspacePaths } from '@/features/workspace/constants/workspace.paths';
import { cn } from '@/utils/cn';

import {
  BankModal,
  PayModal,
  ReportEditor,
  ReportPreview,
} from '../components';
import {
  DEFAULT_MONTH,
  DEFAULT_SESSION_FEE,
  EMPTY_BANK_ACCOUNT,
  HOMEWORK_STATUS_META,
  MONTH_OPTIONS,
  MonthlyReportPaths,
  REPORT_STATUS_META,
} from '../constants';
import {
  countAttendedSessions,
  derivePrimaryHomeworkStatus,
  getMonthlyReportApiErrorMessage,
  groupSessionsByHomework,
  mapDailyFeedbackToSession,
} from '../helpers/mr.helpers';
import { monthlyReportSchema } from '../schemas/mr.schemas';
import {
  fetchDailyFeedbacksList,
  useDeleteMonthlyReport,
  useGetBankConfig,
  useGetClassDailyFeedbacks,
  useGetMonthlyReports,
  useMarkMonthlyReportPaid,
  useRejectMonthlyReportPayment,
  useSendMonthlyReports,
  useUpdateBankConfig,
  useUpsertMonthlyReport,
} from '../services/mr.services';
import type {
  MarkMonthlyReportPaidRequest,
  MonthlyReport,
  MonthlyReportStats,
  UpdateBankConfigRequest,
} from '../types/mr.types';
import { buildTransferNote, formatVnd } from '../utils/qr.utils';

type ViewMode = 'editor' | 'list';

type StudentWithOptionalFee = {
  studentId: string;
  idStudent?: string;
  name: string;
  phone?: string;
  email?: string;
  sessionFee?: number | null;
};

const TeacherReport = () => {
  const navigate = useNavigate();
  const currentUser = useAuthStore(state => state.user);
  const loggedInTeacherName =
    currentUser?.fullName?.trim() || currentUser?.username?.trim() || '';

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
  const [payModalReport, setPayModalReport] = useState<MonthlyReport | null>(
    null
  );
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

  const currentClass = useMemo(
    () => apiClasses.find(item => String(item.id) === selectedClassId) ?? null,
    [apiClasses, selectedClassId]
  );

  const currentClassName = currentClass?.className ?? '';
  const isTutorClass = currentClass?.classType === 'TUTOR';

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
    () => (classStudentsResult?.data ?? []) as StudentWithOptionalFee[],
    [classStudentsResult]
  );

  const { data: classDailyFeedbacks = [], isSuccess: isDailyFeedbacksLoaded } =
    useGetClassDailyFeedbacks(selectedClassId, selectedMonth);

  const { data: bankConfigData } = useGetBankConfig();
  const defaultBankAccount = bankConfigData ?? EMPTY_BANK_ACCOUNT;

  const upsertMutation = useUpsertMonthlyReport();
  const deleteMutation = useDeleteMonthlyReport();
  const sendMutation = useSendMonthlyReports();
  const markPaidMutation = useMarkMonthlyReportPaid();
  const rejectPaymentMutation = useRejectMonthlyReportPayment();
  const updateBankConfigMutation = useUpdateBankConfig();

  const syncedReports = useMemo<MonthlyReport[]>(() => {
    if (!isDailyFeedbacksLoaded) return reports;

    return reports.map(report => {
      const identifiers = new Set(
        [report.studentCode, report.studentId].filter(Boolean).map(String)
      );
      const liveSessions = classDailyFeedbacks
        .filter(fb => identifiers.has(String(fb.studentId)))
        .map(mapDailyFeedbackToSession)
        .sort((a, b) => a.date.localeCompare(b.date));

      const liveSessionsCount = countAttendedSessions(liveSessions);
      const liveHomeworkStatus = derivePrimaryHomeworkStatus(liveSessions);
      const fee = report.sessionFee ?? DEFAULT_SESSION_FEE;
      const shouldRecalcTuition =
        report.status === 'DRAFT' && liveSessionsCount !== report.sessionsCount;

      return {
        ...report,
        homeworkSessions: liveSessions,
        sessionsCount: liveSessionsCount,
        homeworkStatus: liveHomeworkStatus,
        sessionFee: fee,
        tuitionAmount: shouldRecalcTuition
          ? liveSessionsCount * fee
          : report.tuitionAmount,
      };
    });
  }, [reports, classDailyFeedbacks, isDailyFeedbacksLoaded]);

  const stats = useMemo<MonthlyReportStats>(() => {
    return syncedReports.reduce(
      (acc, report) => {
        acc.total += 1;
        if (report.status === 'DRAFT') acc.draft += 1;
        if (report.status === 'SENT') acc.sent += 1;
        if (report.status === 'PENDING_VERIFY') acc.pendingVerify += 1;
        if (report.status === 'PAID') acc.paid += 1;
        return acc;
      },
      { total: 0, draft: 0, sent: 0, pendingVerify: 0, paid: 0 }
    );
  }, [syncedReports]);

  const resolvedActiveId = useMemo(() => {
    if (
      activeReportId &&
      syncedReports.some(item => item.id === activeReportId)
    ) {
      return activeReportId;
    }
    return syncedReports[0]?.id ?? null;
  }, [activeReportId, syncedReports]);

  const activeReport = useMemo<MonthlyReport | null>(() => {
    if (!resolvedActiveId) return null;
    const syncedBase =
      syncedReports.find(item => item.id === resolvedActiveId) ?? null;
    if (!syncedBase) return null;

    const override = draftOverrides[resolvedActiveId];
    const base: MonthlyReport = override
      ? isDailyFeedbacksLoaded
        ? {
            ...override,
            homeworkSessions: syncedBase.homeworkSessions,
            sessionsCount: syncedBase.sessionsCount,
            homeworkStatus: syncedBase.homeworkStatus,
            tuitionAmount:
              override.status === 'DRAFT' &&
              syncedBase.sessionsCount !== override.sessionsCount
                ? syncedBase.sessionsCount *
                  (override.sessionFee ?? DEFAULT_SESSION_FEE)
                : override.tuitionAmount,
          }
        : override
      : syncedBase;

    return {
      ...base,
      classType: base.classType ?? currentClass?.classType,
      teacherName: base.teacherName?.trim() || loggedInTeacherName,
    };
  }, [
    resolvedActiveId,
    draftOverrides,
    syncedReports,
    isDailyFeedbacksLoaded,
    currentClass?.classType,
    loggedInTeacherName,
  ]);

  const qrStale = useMemo(() => {
    if (!resolvedActiveId || !activeReport || activeReport.status === 'PAID') {
      return false;
    }
    const serverReport = reports.find(item => item.id === resolvedActiveId);
    if (!serverReport) return false;
    return (
      activeReport.tuitionAmount !== serverReport.tuitionAmount ||
      (activeReport.transferNote ?? '') !== (serverReport.transferNote ?? '')
    );
  }, [resolvedActiveId, activeReport, reports]);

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
    const payloadReport: MonthlyReport = {
      ...activeReport,
      teacherName: activeReport.teacherName.trim() || loggedInTeacherName,
      classType: activeReport.classType ?? currentClass?.classType,
    };
    const isValid = await validateReport(payloadReport);
    if (!isValid) return;

    try {
      const saved = await upsertMutation.mutateAsync({
        ...payloadReport,
        id: payloadReport.id,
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
    const payloadReport: MonthlyReport = {
      ...activeReport,
      teacherName: activeReport.teacherName.trim() || loggedInTeacherName,
      classType: activeReport.classType ?? currentClass?.classType,
    };
    const isValid = await validateReport(payloadReport);
    if (!isValid) return;

    try {
      const saved = await upsertMutation.mutateAsync({
        ...payloadReport,
        id: payloadReport.id,
      });

      if (saved.status === 'DRAFT') {
        await sendMutation.mutateAsync([saved.id]);
        AppMessage.success(
          `Đã gửi phiếu báo cáo tháng ${selectedMonth} cho phụ huynh em ${saved.studentName}`
        );
      } else {
        AppMessage.success(`Đã cập nhật phiếu của ${saved.studentName}`);
      }

      clearOverride(saved.id);
      setActiveReportId(saved.id);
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
      // Fetch daily feedbacks for the class & month once to hydrate all drafts
      const numericClassId = Number(selectedClassId);
      let monthlyFeedbacks: Awaited<
        ReturnType<typeof fetchDailyFeedbacksList>
      > = [];
      if (Number.isFinite(numericClassId) && numericClassId > 0) {
        try {
          monthlyFeedbacks = await fetchDailyFeedbacksList({
            classId: numericClassId,
            month: selectedMonth,
          });
        } catch {
          monthlyFeedbacks = [];
        }
      }

      for (const student of studentsToCreate) {
        try {
          const studentIdentifiers = new Set(
            [student.studentId, student.idStudent]
              .filter(Boolean)
              .map(val => String(val))
          );

          const homeworkSessions = monthlyFeedbacks
            .filter(fb => studentIdentifiers.has(String(fb.studentId)))
            .map(mapDailyFeedbackToSession)
            .sort((a, b) => a.date.localeCompare(b.date));

          const attendedCount = countAttendedSessions(homeworkSessions);
          const studentSessionFee =
            typeof student.sessionFee === 'number' && student.sessionFee > 0
              ? student.sessionFee
              : DEFAULT_SESSION_FEE;

          const saved = await upsertMutation.mutateAsync({
            month: selectedMonth,
            classId: selectedClassId,
            className: currentClassName,
            classType: currentClass?.classType,
            studentId: student.idStudent || student.studentId,
            studentCode: student.studentId,
            studentName: student.name,
            parentName: `Phụ huynh em ${student.name}`,
            parentPhone: student.phone ?? '',
            parentEmail: student.email || undefined,
            teacherName: loggedInTeacherName,
            algebraTags: [],
            algebraComment: '',
            geometryTags: [],
            geometryComment: '',
            homeworkStatus: derivePrimaryHomeworkStatus(homeworkSessions),
            homeworkNote: '',
            homeworkSessions,
            sessionsCount: attendedCount,
            sessionFee: studentSessionFee,
            tuitionAmount: attendedCount * studentSessionFee,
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

  const handleConfirmPaid = async (payload: MarkMonthlyReportPaidRequest) => {
    const studentName = payModalReport?.studentName ?? '';
    try {
      await markPaidMutation.mutateAsync(payload);
      clearOverride(payload.id);
      setPayModalReport(null);
      AppMessage.success(
        `Đã đối soát và xác nhận em ${studentName} đã đóng học phí`
      );
    } catch (error) {
      AppMessage.error(
        getMonthlyReportApiErrorMessage(
          error,
          'Không thể xác nhận đối soát học phí!'
        )
      );
    }
  };

  const handleRejectPayment = async (reason: string) => {
    if (!payModalReport) return;
    const studentName = payModalReport.studentName;
    try {
      await rejectPaymentMutation.mutateAsync({
        id: payModalReport.id,
        reason,
      });
      clearOverride(payModalReport.id);
      setPayModalReport(null);
      AppMessage.success(
        `Đã từ chối xác nhận và gửi yêu cầu bổ sung cho phụ huynh em ${studentName}`
      );
    } catch (error) {
      AppMessage.error(
        getMonthlyReportApiErrorMessage(
          error,
          'Không thể từ chối xác nhận thanh toán!'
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

  const handleSaveDefaultBank = async (payload: UpdateBankConfigRequest) => {
    try {
      const updated = await updateBankConfigMutation.mutateAsync(payload);
      if (payload.applyToDrafts) {
        setDraftOverrides(prev => {
          const next: Record<string, MonthlyReport> = {};
          Object.entries(prev).forEach(([id, draft]) => {
            next[id] =
              draft.status === 'DRAFT'
                ? { ...draft, bankAccount: { ...updated } }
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
      render: (_, record) => {
        const hideCode = isTutorClass || record.classType === 'TUTOR';
        return (
          <div>
            <div className="font-semibold text-slate-900">
              {record.studentName}
            </div>
            {!hideCode && record.studentCode && (
              <div className="text-xs text-slate-500">
                Mã HS: {record.studentCode}
              </div>
            )}
          </div>
        );
      },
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
      key: 'homeworkStatus',
      render: (_, record) => {
        const sessions = record.homeworkSessions ?? [];
        if (sessions.length === 0) {
          const meta = HOMEWORK_STATUS_META[record.homeworkStatus];
          return <AppTag color={meta.tagColor}>{meta.label}</AppTag>;
        }
        const grouped = groupSessionsByHomework(sessions);
        return (
          <Space size={4} wrap>
            <AppTag color="success" size="small">
              Đủ: {grouped.COMPLETE.length}
            </AppTag>
            {grouped.INCOMPLETE.length > 0 && (
              <AppTag color="warning" size="small">
                Thiếu: {grouped.INCOMPLETE.length}
              </AppTag>
            )}
            {grouped.NOT_DONE.length > 0 && (
              <AppTag color="error" size="small">
                Chưa làm: {grouped.NOT_DONE.length}
              </AppTag>
            )}
          </Space>
        );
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

          {(record.status === 'SENT' || record.status === 'PENDING_VERIFY') && (
            <AppButton
              size="small"
              type={record.status === 'PENDING_VERIFY' ? 'primary' : 'default'}
              icon={<CheckCircleOutlined />}
              onClick={() => setPayModalReport(record)}
            >
              {record.status === 'PENDING_VERIFY'
                ? 'Duyệt thanh toán'
                : 'Đối chiếu & Đã đóng'}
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
                title="Không thể tải danh sách báo cáo cuối tháng"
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
            ) : syncedReports.length === 0 ? (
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
                  {syncedReports.map(report => {
                    const isActive = report.id === resolvedActiveId;
                    const statusMeta = REPORT_STATUS_META[report.status];
                    const hideCode =
                      isTutorClass || report.classType === 'TUTOR';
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
                        <span>
                          {report.studentName}
                          {!hideCode && report.studentCode
                            ? ` (${report.studentCode})`
                            : ''}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {activeReport && (
                  <div className="teacher-monthly-report__split">
                    <ReportEditor
                      report={activeReport}
                      saving={upsertMutation.isPending}
                      sending={
                        upsertMutation.isPending || sendMutation.isPending
                      }
                      onChange={handleDraftChange}
                      onSaveDraft={handleSaveDraft}
                      onSend={handleSendActiveReport}
                      onOpenSchedule={() => navigate(WorkspacePaths.CALENDAR)}
                      onOpenBankConfig={() => setBankModalOpen(true)}
                    />

                    <div className="teacher-monthly-report__preview-col">
                      <ReportPreview
                        report={activeReport}
                        qrStale={qrStale}
                        showExportActions
                        extraActions={
                          activeReport.status === 'SENT' ||
                          activeReport.status === 'PENDING_VERIFY' ? (
                            <AppButton
                              type="primary"
                              icon={<CheckCircleOutlined />}
                              onClick={() => setPayModalReport(activeReport)}
                            >
                              {activeReport.status === 'PENDING_VERIFY'
                                ? 'Duyệt thanh toán'
                                : 'Đối chiếu & Đã đóng'}
                            </AppButton>
                          ) : undefined
                        }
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
                      Chờ xác nhận
                    </span>
                    <span className="teacher-monthly-report__stat-value teacher-monthly-report__stat-value--pending">
                      {stats.pendingVerify}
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
                  dataSource={syncedReports}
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

      <BankModal
        key={bankModalOpen ? 'bank-modal-open' : 'bank-modal-closed'}
        open={bankModalOpen}
        initialAccount={defaultBankAccount}
        saving={updateBankConfigMutation.isPending}
        onCancel={() => setBankModalOpen(false)}
        onSave={handleSaveDefaultBank}
      />

      <PayModal
        key={payModalReport ? `pay-${payModalReport.id}` : 'pay-closed'}
        open={Boolean(payModalReport)}
        report={payModalReport}
        mode="teacher_verify"
        saving={markPaidMutation.isPending}
        rejecting={rejectPaymentMutation.isPending}
        onCancel={() => setPayModalReport(null)}
        onConfirm={handleConfirmPaid}
        onReject={handleRejectPayment}
      />
    </AppPage>
  );
};

export default TeacherReport;
