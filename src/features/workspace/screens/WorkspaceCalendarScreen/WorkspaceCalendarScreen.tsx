import {
  CalendarOutlined,
  CheckCircleOutlined,
  CloseOutlined,
  ProjectOutlined,
  SaveOutlined,
  TeamOutlined,
} from '@ant-design/icons';
import type { CalendarProps } from 'antd';
import {
  Alert,
  Badge,
  Calendar,
  DatePicker,
  Empty,
  Input,
  message,
  Modal,
  Segmented,
  Select,
  Spin,
  Tooltip,
} from 'antd';
import dayjs, { type Dayjs } from 'dayjs';
import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router';

import AppButton from '@/components/AppButton/AppButton';
import AppCard from '@/components/AppCard/AppCard';
import AppPage from '@/components/AppPage/AppPage';
import AppTag from '@/components/AppTag/AppTag';
import { useGetClasses } from '@/features/teachers/services/teacher.services';

import { WorkspacePaths } from '../../constants/workspace.paths';
import {
  useDeleteDailyFeedback,
  useGetDailyFeedbackCalendar,
  useUpsertDailyFeedback,
} from '../../services/dailyFeedback.services';
import type {
  CalendarEventItem,
  CalendarStudentItem,
  DailyAttendanceStatus,
  HomeworkStatus,
} from '../../types/dailyFeedback.types';

type DraftAttendance = 'NONE' | DailyAttendanceStatus;

type StudentModalDraft = {
  studentKey: string;
  student: CalendarStudentItem;
  existingId?: number;
  status: DraftAttendance;
  homeworkStatus: HomeworkStatus;
  note: string;
  initialStatus: DraftAttendance;
  initialHomeworkStatus: HomeworkStatus;
  initialNote: string;
};

const HOMEWORK_META: Record<
  HomeworkStatus,
  { label: string; shortLabel: string; color: string; bg: string }
> = {
  COMPLETE: {
    label: 'Đủ BTVN',
    shortLabel: 'Đủ',
    color: '#16a34a',
    bg: '#dcfce7',
  },
  INCOMPLETE: {
    label: 'Làm thiếu',
    shortLabel: 'Thiếu',
    color: '#ca8a04',
    bg: '#fef9c3',
  },
  NOT_DONE: {
    label: 'Chưa làm',
    shortLabel: 'Chưa làm',
    color: '#dc2626',
    bg: '#fee2e2',
  },
};

const ATTENDANCE_LABELS: Record<DailyAttendanceStatus, string> = {
  PRESENT: 'Có học',
  LATE: 'Đi muộn',
  ABSENT: 'Vắng',
};

const getStudentKey = (classId: number | string, studentId: string) =>
  `${classId}:${studentId}`;

const isTaughtStatus = (status: DailyAttendanceStatus) =>
  status === 'PRESENT' || status === 'LATE';

const hexToRgba = (hex: string, alpha: number): string => {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return `rgba(37, 99, 235, ${alpha})`;
  const r = Number.parseInt(clean.slice(0, 2), 16);
  const g = Number.parseInt(clean.slice(2, 4), 16);
  const b = Number.parseInt(clean.slice(4, 6), 16);
  if ([r, g, b].some(Number.isNaN)) return `rgba(37, 99, 235, ${alpha})`;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};

const WorkspaceCalendarScreen = () => {
  const navigate = useNavigate();
  const [messageApi, contextHolder] = message.useMessage();

  const [selectedClassId, setSelectedClassId] = useState<string>('ALL');
  const [selectedMonth, setSelectedMonth] = useState<Dayjs>(() => dayjs());
  const [selectedStudentKey, setSelectedStudentKey] = useState<string | null>(
    null
  );
  const [modalDate, setModalDate] = useState<Dayjs | null>(null);
  const [draftOverrides, setDraftOverrides] = useState<
    Record<
      string,
      Partial<Pick<StudentModalDraft, 'status' | 'homeworkStatus' | 'note'>>
    >
  >({});
  const [isSaving, setIsSaving] = useState(false);

  const monthParam = selectedMonth.format('YYYY-MM');
  const classIdParam = selectedClassId === 'ALL' ? undefined : selectedClassId;

  const { data: classesData, isLoading: isLoadingClasses } = useGetClasses();
  const classes = useMemo(() => classesData ?? [], [classesData]);

  const {
    data: calendarData,
    isFetching: isFetchingCalendar,
    refetch: refetchCalendar,
  } = useGetDailyFeedbackCalendar(
    {
      month: monthParam,
      classId: classIdParam,
    },
    {
      enabled: !isLoadingClasses,
    }
  );

  const { mutateAsync: upsertDailyFeedback } = useUpsertDailyFeedback();
  const { mutateAsync: deleteDailyFeedback } = useDeleteDailyFeedback();

  const students = useMemo(
    () => calendarData?.students ?? [],
    [calendarData?.students]
  );
  const allEvents = useMemo(
    () => calendarData?.events ?? [],
    [calendarData?.events]
  );

  const classOptions = useMemo(
    () => [
      { value: 'ALL', label: 'Tất cả lớp' },
      ...classes.map(cls => ({
        value: String(cls.id),
        label: cls.className,
      })),
    ],
    [classes]
  );

  const sessionCountByStudent = useMemo(() => {
    const counts = new Map<string, number>();
    for (const evt of allEvents) {
      if (!isTaughtStatus(evt.attendanceStatus)) continue;
      const key = getStudentKey(evt.classId, evt.studentId);
      counts.set(key, (counts.get(key) ?? 0) + 1);
    }
    return counts;
  }, [allEvents]);

  const filteredStudents = useMemo(() => {
    if (!selectedStudentKey) return students;
    return students.filter(
      s => getStudentKey(s.classId, s.studentId) === selectedStudentKey
    );
  }, [students, selectedStudentKey]);

  const filteredEvents = useMemo(() => {
    if (!selectedStudentKey) return allEvents;
    return allEvents.filter(
      evt => getStudentKey(evt.classId, evt.studentId) === selectedStudentKey
    );
  }, [allEvents, selectedStudentKey]);

  const eventsByDate = useMemo(() => {
    const map = new Map<string, CalendarEventItem[]>();
    for (const evt of filteredEvents) {
      const list = map.get(evt.sessionDate) ?? [];
      list.push(evt);
      map.set(evt.sessionDate, list);
    }
    return map;
  }, [filteredEvents]);

  const totalTaughtSessions = useMemo(
    () =>
      filteredEvents.filter(evt => isTaughtStatus(evt.attendanceStatus)).length,
    [filteredEvents]
  );

  const drafts = useMemo<StudentModalDraft[]>(() => {
    if (!modalDate) return [];
    if (isFetchingCalendar && !modalDate.isSame(selectedMonth, 'month')) {
      return [];
    }

    const dateStr = modalDate.format('YYYY-MM-DD');
    const eventMap = new Map<string, CalendarEventItem>();
    for (const evt of allEvents) {
      if (evt.sessionDate === dateStr) {
        eventMap.set(getStudentKey(evt.classId, evt.studentId), evt);
      }
    }

    return filteredStudents.map(student => {
      const key = getStudentKey(student.classId, student.studentId);
      const existing = eventMap.get(key);
      const initialStatus: DraftAttendance =
        existing?.attendanceStatus ?? 'NONE';
      const initialHomeworkStatus: HomeworkStatus =
        existing?.homeworkStatus ?? 'COMPLETE';
      const initialNote = existing?.note ?? '';
      const override = draftOverrides[key];

      return {
        studentKey: key,
        student,
        existingId: existing?.id,
        status: override?.status ?? initialStatus,
        homeworkStatus: override?.homeworkStatus ?? initialHomeworkStatus,
        note: override?.note ?? initialNote,
        initialStatus,
        initialHomeworkStatus,
        initialNote,
      };
    });
  }, [
    modalDate,
    allEvents,
    filteredStudents,
    isFetchingCalendar,
    selectedMonth,
    draftOverrides,
  ]);

  const handleClassChange = (value: string) => {
    setSelectedClassId(value);
    setSelectedStudentKey(null);
  };

  const handleToggleStudent = (key: string) => {
    setSelectedStudentKey(prev => (prev === key ? null : key));
  };

  const handleOpenDateModal = (date: Dayjs) => {
    if (!date.isSame(selectedMonth, 'month')) {
      setSelectedMonth(date);
    }
    setDraftOverrides({});
    setModalDate(date);
  };

  const handleCalendarSelect: CalendarProps<Dayjs>['onSelect'] = (
    date,
    selectInfo
  ) => {
    if (selectInfo.source === 'date') {
      handleOpenDateModal(date);
    }
  };

  const handlePanelChange: CalendarProps<Dayjs>['onPanelChange'] = date => {
    setSelectedMonth(date);
  };

  const updateDraft = (
    studentKey: string,
    patch: Partial<
      Pick<StudentModalDraft, 'status' | 'homeworkStatus' | 'note'>
    >
  ) => {
    setDraftOverrides(prev => ({
      ...prev,
      [studentKey]: {
        ...prev[studentKey],
        ...patch,
      },
    }));
  };

  const handleSaveModal = async () => {
    if (!modalDate || isSaving) return;

    const dateStr = modalDate.format('YYYY-MM-DD');
    const changedRows = drafts.filter(row => {
      if (row.status !== row.initialStatus) return true;
      if (row.status === 'NONE') return false;
      return (
        row.homeworkStatus !== row.initialHomeworkStatus ||
        row.note.trim() !== row.initialNote.trim()
      );
    });

    if (changedRows.length === 0) {
      messageApi.info('Không có thay đổi nào để lưu.');
      setDraftOverrides({});
      setModalDate(null);
      return;
    }

    setIsSaving(true);
    try {
      const tasks: Promise<unknown>[] = [];

      for (const row of changedRows) {
        if (row.status === 'NONE') {
          if (row.existingId !== undefined) {
            tasks.push(
              deleteDailyFeedback({
                classId: row.student.classId,
                feedbackId: row.existingId,
              })
            );
          }
          continue;
        }

        tasks.push(
          upsertDailyFeedback({
            classId: row.student.classId,
            studentId: row.student.studentId,
            studentName: row.student.name,
            sessionDate: dateStr,
            attendanceStatus: row.status,
            homeworkStatus: row.homeworkStatus,
            note: row.note.trim() || null,
          })
        );
      }

      await Promise.all(tasks);
      await refetchCalendar();
      messageApi.success(
        `Đã lưu điểm danh ngày ${modalDate.format('DD/MM/YYYY')}!`
      );
      setDraftOverrides({});
      setModalDate(null);
    } catch {
      messageApi.error(
        'Có lỗi khi lưu điểm danh. Vui lòng kiểm tra lại và thử lại!'
      );
    } finally {
      setIsSaving(false);
    }
  };

  const cellRender: CalendarProps<Dayjs>['cellRender'] = (current, info) => {
    if (info.type !== 'date') {
      return info.originNode;
    }

    const dateStr = current.format('YYYY-MM-DD');
    const dayEvents = eventsByDate.get(dateStr) ?? [];
    if (dayEvents.length === 0) return null;

    return (
      <ul className="cal-event-list">
        {dayEvents.map(evt => {
          const hw =
            HOMEWORK_META[evt.homeworkStatus] ?? HOMEWORK_META.COMPLETE;
          const isAbsent = evt.attendanceStatus === 'ABSENT';
          const color = evt.studentColor || '#2563eb';
          const tooltipText = [
            evt.studentName,
            evt.className,
            ATTENDANCE_LABELS[evt.attendanceStatus],
            isAbsent ? null : hw.label,
            evt.note ? `Ghi chú: ${evt.note}` : null,
          ]
            .filter(Boolean)
            .join(' • ');

          return (
            <li key={`${evt.classId}-${evt.studentId}-${evt.id}`}>
              <Tooltip title={tooltipText}>
                <div
                  className={`cal-event-pill ${isAbsent ? 'cal-event-pill--absent' : ''}`}
                  style={
                    isAbsent
                      ? undefined
                      : {
                          backgroundColor: hexToRgba(color, 0.14),
                          borderColor: hexToRgba(color, 0.45),
                          color,
                        }
                  }
                >
                  <span
                    className="cal-event-pill-name"
                    style={isAbsent ? undefined : { color }}
                  >
                    {evt.studentName}
                    {isAbsent ? ' (Vắng)' : ''}
                  </span>
                  {!isAbsent && (
                    <span
                      className="cal-hw-dot"
                      style={{ backgroundColor: hw.color }}
                      aria-label={hw.label}
                    />
                  )}
                </div>
              </Tooltip>
            </li>
          );
        })}
      </ul>
    );
  };

  return (
    <>
      {contextHolder}
      <AppPage
        titlePage={
          <div className="flex flex-wrap items-center gap-2.5">
            <span>Lịch dạy &amp; Điểm danh theo học sinh</span>
            <AppTag color="blue" icon={<CalendarOutlined />}>
              Tháng {selectedMonth.format('MM/YYYY')}
            </AppTag>
          </div>
        }
        hiddenBackPage
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <Select
              value={selectedClassId}
              options={classOptions}
              onChange={handleClassChange}
              loading={isLoadingClasses}
              className="min-w-44"
              aria-label="Lọc theo lớp học"
            />
            <DatePicker
              picker="month"
              value={selectedMonth}
              format="MM/YYYY"
              allowClear={false}
              onChange={val => {
                if (val) setSelectedMonth(val);
              }}
              aria-label="Chọn tháng"
            />
            <AppButton
              type="primary"
              icon={<ProjectOutlined />}
              onClick={() => navigate(WorkspacePaths.BOARD)}
            >
              Mở bảng Kanban
            </AppButton>
          </div>
        }
      >
        <div className="mt-5 space-y-4">
          {/* Quick stats & homework legend */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="cal-stat-badge">
                <CheckCircleOutlined className="text-emerald-600" />
                <span className="text-slate-600">
                  Tổng buổi đã dạy tháng {selectedMonth.format('MM/YYYY')}:
                </span>
                <strong className="text-slate-900">
                  {totalTaughtSessions}
                </strong>
              </div>
              <div className="cal-stat-badge">
                <TeamOutlined className="text-blue-600" />
                <span className="text-slate-600">Số học sinh:</span>
                <strong className="text-slate-900">
                  {filteredStudents.length}
                </strong>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600">
              <span className="font-medium text-slate-500">BTVN:</span>
              {(['COMPLETE', 'INCOMPLETE', 'NOT_DONE'] as HomeworkStatus[]).map(
                key => (
                  <span key={key} className="inline-flex items-center gap-1.5">
                    <span
                      className="cal-hw-dot"
                      style={{ backgroundColor: HOMEWORK_META[key].color }}
                    />
                    {HOMEWORK_META[key].label}
                  </span>
                )
              )}
              <span className="inline-flex items-center gap-1.5">
                <span className="cal-hw-dot cal-hw-dot--absent" />
                Vắng
              </span>
            </div>
          </div>

          {/* Student legend bar */}
          {students.length > 0 && (
            <AppCard className="cal-legend-card">
              <div className="flex flex-wrap items-center gap-2">
                <span className="mr-1 text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Học sinh:
                </span>
                {students.map(student => {
                  const key = getStudentKey(student.classId, student.studentId);
                  const isActive = selectedStudentKey === key;
                  const count = sessionCountByStudent.get(key) ?? 0;

                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => handleToggleStudent(key)}
                      className={`cal-student-chip ${isActive ? 'cal-student-chip--active' : ''}`}
                      style={
                        isActive
                          ? {
                              borderColor: student.color,
                              backgroundColor: hexToRgba(student.color, 0.12),
                            }
                          : undefined
                      }
                    >
                      <span
                        className="cal-student-chip-dot"
                        style={{ backgroundColor: student.color }}
                      />
                      <span className="font-medium text-slate-800">
                        {student.name}
                      </span>
                      {selectedClassId === 'ALL' && (
                        <span className="text-xs text-slate-400">
                          ({student.className})
                        </span>
                      )}
                      <Badge
                        count={count}
                        showZero
                        size="small"
                        color={student.color}
                        overflowCount={99}
                      />
                    </button>
                  );
                })}
                {selectedStudentKey && (
                  <button
                    type="button"
                    onClick={() => setSelectedStudentKey(null)}
                    className="cal-student-chip-clear"
                  >
                    <CloseOutlined className="text-[10px]" />
                    Bỏ lọc
                  </button>
                )}
              </div>
            </AppCard>
          )}

          {/* Empty state vs Calendar */}
          {!isLoadingClasses && classes.length === 0 ? (
            <AppCard className="workspace-calendar-card py-12">
              <Empty description="Chưa có lớp học nào. Hãy tạo lớp học và thêm học sinh để bắt đầu điểm danh trên lịch." />
            </AppCard>
          ) : (
            <div className="space-y-3">
              {!isFetchingCalendar && students.length === 0 && (
                <Alert
                  type="info"
                  showIcon
                  message="Chưa có học sinh nào trong phạm vi đã chọn. Hãy thêm học sinh vào lớp để bắt đầu điểm danh theo ngày."
                />
              )}
              <AppCard className="workspace-calendar-card">
                <Spin spinning={isFetchingCalendar && !modalDate}>
                  <Calendar
                    fullscreen
                    value={selectedMonth}
                    cellRender={cellRender}
                    onSelect={handleCalendarSelect}
                    onPanelChange={handlePanelChange}
                  />
                </Spin>
              </AppCard>
            </div>
          )}
        </div>
      </AppPage>

      {/* Date attendance & homework modal */}
      <Modal
        title={
          modalDate
            ? `Điểm danh & BTVN ngày ${modalDate.format('DD/MM/YYYY')}`
            : 'Điểm danh & BTVN'
        }
        open={Boolean(modalDate)}
        onCancel={() => {
          if (!isSaving) setModalDate(null);
        }}
        width={760}
        destroyOnHidden
        footer={[
          <AppButton
            key="cancel"
            disabled={isSaving}
            onClick={() => setModalDate(null)}
          >
            Hủy
          </AppButton>,
          <AppButton
            key="save"
            type="primary"
            icon={<SaveOutlined />}
            loading={isSaving}
            disabled={drafts.length === 0}
            onClick={handleSaveModal}
          >
            Lưu điểm danh
          </AppButton>,
        ]}
      >
        {isFetchingCalendar &&
        modalDate &&
        !modalDate.isSame(selectedMonth, 'month') ? (
          <div className="flex h-40 items-center justify-center">
            <Spin />
          </div>
        ) : drafts.length === 0 ? (
          <Empty
            className="py-8"
            description="Không có học sinh nào trong phạm vi đã chọn."
          />
        ) : (
          <div className="max-h-[60vh] space-y-3 overflow-y-auto pr-1 pt-2">
            {drafts.map(row => {
              const isAttended =
                row.status === 'PRESENT' || row.status === 'LATE';
              const hwMeta = HOMEWORK_META[row.homeworkStatus];

              return (
                <div key={row.studentKey} className="cal-modal-student-row">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className="cal-student-chip-dot"
                        style={{ backgroundColor: row.student.color }}
                      />
                      <span className="font-semibold text-slate-900">
                        {row.student.name}
                      </span>
                      <AppTag color="default">{row.student.className}</AppTag>
                    </div>

                    <Segmented<DraftAttendance>
                      size="small"
                      value={row.status}
                      onChange={value =>
                        updateDraft(row.studentKey, { status: value })
                      }
                      options={[
                        { label: 'Chưa dạy', value: 'NONE' },
                        { label: 'Có học', value: 'PRESENT' },
                        { label: 'Muộn', value: 'LATE' },
                        { label: 'Vắng', value: 'ABSENT' },
                      ]}
                    />
                  </div>

                  {row.status !== 'NONE' && (
                    <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      <div className="flex items-center gap-2">
                        <span className="shrink-0 text-xs font-medium text-slate-600">
                          BTVN:
                        </span>
                        <Segmented<HomeworkStatus>
                          size="small"
                          disabled={!isAttended}
                          value={row.homeworkStatus}
                          onChange={value =>
                            updateDraft(row.studentKey, {
                              homeworkStatus: value,
                            })
                          }
                          options={(
                            [
                              'COMPLETE',
                              'INCOMPLETE',
                              'NOT_DONE',
                            ] as HomeworkStatus[]
                          ).map(hwKey => ({
                            value: hwKey,
                            label: (
                              <span
                                className="inline-flex items-center gap-1"
                                style={
                                  row.homeworkStatus === hwKey && isAttended
                                    ? {
                                        color: HOMEWORK_META[hwKey].color,
                                        fontWeight: 600,
                                      }
                                    : undefined
                                }
                              >
                                <span
                                  className="cal-hw-dot"
                                  style={{
                                    backgroundColor: HOMEWORK_META[hwKey].color,
                                  }}
                                />
                                {HOMEWORK_META[hwKey].shortLabel}
                              </span>
                            ),
                          }))}
                        />
                        {isAttended && (
                          <span
                            className="hidden text-xs font-medium md:inline"
                            style={{ color: hwMeta.color }}
                          >
                            {hwMeta.label}
                          </span>
                        )}
                      </div>

                      <Input
                        size="small"
                        value={row.note}
                        onChange={e =>
                          updateDraft(row.studentKey, { note: e.target.value })
                        }
                        placeholder="Ghi chú buổi học (tùy chọn)"
                        maxLength={200}
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </Modal>
    </>
  );
};

export default WorkspaceCalendarScreen;
