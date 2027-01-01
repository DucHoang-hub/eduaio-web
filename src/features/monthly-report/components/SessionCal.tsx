import { Button, Input, Popover, Segmented, Tooltip } from 'antd';
import { type CSSProperties, type FC, useMemo, useState } from 'react';

import { cn } from '@/utils/cn';

import {
  HOMEWORK_STATUS_META,
  HOMEWORK_STATUS_OPTIONS,
  WEEKDAY_LABELS,
} from '../constants/mr.const';
import {
  buildCalendarMonthGrid,
  formatFullDateVi,
  isAttendedStatus,
  toIsoDateString,
} from '../helpers/mr.helpers';
import type {
  AttendanceStatus,
  HomeworkStatus,
  SessionRecord,
} from '../types/mr.types';
import { formatMonthLabel } from '../utils/qr.utils';

export type SessionCalProps = {
  month: string;
  sessions: SessionRecord[];
  interactive?: boolean;
  saving?: boolean;
  compact?: boolean;
  onUpsertSession?: (
    date: string,
    att: AttendanceStatus,
    hw: HomeworkStatus,
    note?: string
  ) => Promise<void> | void;
  onDeleteSession?: (session: SessionRecord) => Promise<void> | void;
};

type DayEditorState = {
  attendance: AttendanceStatus;
  homework: HomeworkStatus;
  note: string;
};

const SessionCal: FC<SessionCalProps> = ({
  month,
  sessions,
  interactive = false,
  saving = false,
  compact = false,
  onUpsertSession,
  onDeleteSession,
}) => {
  const [openDate, setOpenDate] = useState<string | null>(null);
  const [editorState, setEditorState] = useState<DayEditorState>({
    attendance: 'PRESENT',
    homework: 'COMPLETE',
    note: '',
  });

  const grid = useMemo(() => buildCalendarMonthGrid(month), [month]);
  const sessionMap = useMemo(() => {
    const map = new Map<string, SessionRecord>();
    sessions.forEach(item => {
      if (item.date) map.set(item.date, item);
    });
    return map;
  }, [sessions]);

  const handleOpenChange = (
    dateStr: string,
    nextOpen: boolean,
    existing?: SessionRecord
  ) => {
    if (!interactive) return;
    if (nextOpen) {
      setEditorState({
        attendance: existing
          ? existing.attendanceStatus === 'ABSENT'
            ? 'ABSENT'
            : 'PRESENT'
          : 'PRESENT',
        homework: existing?.homeworkStatus ?? 'COMPLETE',
        note: existing?.note ?? '',
      });
      setOpenDate(dateStr);
    } else if (openDate === dateStr) {
      setOpenDate(null);
    }
  };

  const handleSaveDay = async (dateStr: string) => {
    if (!onUpsertSession || saving) return;
    await onUpsertSession(
      dateStr,
      editorState.attendance,
      editorState.homework,
      editorState.note.trim() || undefined
    );
    setOpenDate(null);
  };

  const handleDeleteDay = async (existing: SessionRecord) => {
    if (!onDeleteSession || saving) return;
    await onDeleteSession(existing);
    setOpenDate(null);
  };

  const buildTooltipText = (
    dateStr: string,
    session?: SessionRecord
  ): string => {
    if (!session) {
      return interactive
        ? `Ngày ${formatFullDateVi(dateStr)} — bấm để ghi buổi học`
        : '';
    }
    if (!isAttendedStatus(session.attendanceStatus)) {
      return `${formatFullDateVi(dateStr)}: Vắng${session.note ? ` (${session.note})` : ''}`;
    }
    const hwMeta = HOMEWORK_STATUS_META[session.homeworkStatus];
    return `${formatFullDateVi(dateStr)}: Có học • BTVN ${hwMeta.label}${session.note ? ` (${session.note})` : ''}`;
  };

  return (
    <div
      className={cn(
        'session-cal',
        compact && 'session-cal--compact',
        interactive && 'session-cal--interactive'
      )}
    >
      <div className="session-cal__head">
        <span className="session-cal__title">
          Lịch học tháng {formatMonthLabel(month)}
        </span>
        {interactive && (
          <span className="session-cal__hint">Bấm ngày để điểm danh</span>
        )}
      </div>

      <div className="session-cal__weekdays">
        {WEEKDAY_LABELS.map(label => (
          <span key={label} className="session-cal__weekday">
            {label}
          </span>
        ))}
      </div>

      <div className="session-cal__grid">
        {grid.weeks.flat().map((day, idx) => {
          if (!day) {
            return (
              <span
                key={`empty-${idx}`}
                className="session-cal__cell session-cal__cell--empty"
              />
            );
          }

          const dateStr = toIsoDateString(grid.year, grid.monthIndex, day);
          const session = sessionMap.get(dateStr);
          const attended = session
            ? isAttendedStatus(session.attendanceStatus)
            : false;
          const absent = session ? !attended : false;
          const hwMeta =
            session && attended
              ? HOMEWORK_STATUS_META[session.homeworkStatus]
              : undefined;

          const badgeStyle: CSSProperties | undefined = hwMeta
            ? {
                backgroundColor: hwMeta.badgeBg,
                borderColor: hwMeta.badgeBorder,
                color: hwMeta.badgeText,
              }
            : undefined;

          const tooltipTitle = buildTooltipText(dateStr, session);

          const dayButton = (
            <button
              type="button"
              disabled={!interactive}
              className={cn(
                'session-cal__day',
                attended && 'session-cal__day--attended',
                absent && 'session-cal__day--absent',
                interactive && 'session-cal__day--clickable'
              )}
              style={badgeStyle}
              aria-label={tooltipTitle || `Ngày ${day}`}
            >
              {day}
            </button>
          );

          if (!interactive) {
            return (
              <span key={dateStr} className="session-cal__cell">
                {tooltipTitle ? (
                  <Tooltip title={tooltipTitle}>{dayButton}</Tooltip>
                ) : (
                  dayButton
                )}
              </span>
            );
          }

          const popoverContent = (
            <div className="session-cal__popover">
              <div className="session-cal__popover-title">
                Ngày {formatFullDateVi(dateStr)}
              </div>

              <div className="session-cal__popover-field">
                <span className="session-cal__popover-label">Điểm danh</span>
                <Segmented<'PRESENT' | 'ABSENT'>
                  block
                  size="small"
                  value={
                    editorState.attendance === 'ABSENT' ? 'ABSENT' : 'PRESENT'
                  }
                  onChange={value =>
                    setEditorState(prev => ({ ...prev, attendance: value }))
                  }
                  options={[
                    { value: 'PRESENT', label: 'Có học' },
                    { value: 'ABSENT', label: 'Vắng' },
                  ]}
                />
              </div>

              {editorState.attendance !== 'ABSENT' && (
                <div className="session-cal__popover-field">
                  <span className="session-cal__popover-label">
                    Bài tập về nhà
                  </span>
                  <Segmented<HomeworkStatus>
                    block
                    size="small"
                    value={editorState.homework}
                    onChange={value =>
                      setEditorState(prev => ({ ...prev, homework: value }))
                    }
                    options={HOMEWORK_STATUS_OPTIONS.map(option => ({
                      value: option.value,
                      label: (
                        <span className="session-cal__hw-opt">
                          <span
                            className="session-cal__dot"
                            style={{
                              backgroundColor: option.badgeBg,
                              borderColor: option.badgeBorder,
                            }}
                          />
                          {option.shortLabel}
                        </span>
                      ),
                    }))}
                  />
                </div>
              )}

              <div className="session-cal__popover-field">
                <span className="session-cal__popover-label">Ghi chú</span>
                <Input
                  size="small"
                  value={editorState.note}
                  maxLength={200}
                  placeholder="Ghi chú buổi học (tuỳ chọn)"
                  onChange={event =>
                    setEditorState(prev => ({
                      ...prev,
                      note: event.target.value,
                    }))
                  }
                />
              </div>

              <div className="session-cal__popover-actions">
                {session && onDeleteSession ? (
                  <Button
                    size="small"
                    danger
                    loading={saving}
                    onClick={() => handleDeleteDay(session)}
                  >
                    Bỏ buổi
                  </Button>
                ) : (
                  <span />
                )}
                <div className="session-cal__popover-right">
                  <Button
                    size="small"
                    disabled={saving}
                    onClick={() => setOpenDate(null)}
                  >
                    Đóng
                  </Button>
                  <Button
                    size="small"
                    type="primary"
                    loading={saving}
                    onClick={() => handleSaveDay(dateStr)}
                  >
                    Lưu
                  </Button>
                </div>
              </div>
            </div>
          );

          return (
            <span key={dateStr} className="session-cal__cell">
              <Popover
                trigger="click"
                open={openDate === dateStr}
                onOpenChange={nextOpen =>
                  handleOpenChange(dateStr, nextOpen, session)
                }
                content={popoverContent}
                placement="top"
                destroyOnHidden
              >
                {dayButton}
              </Popover>
            </span>
          );
        })}
      </div>

      <div className="session-cal__legend">
        {HOMEWORK_STATUS_OPTIONS.map(option => (
          <span key={option.value} className="session-cal__legend-item">
            <span
              className="session-cal__dot"
              style={{
                backgroundColor: option.badgeBg,
                borderColor: option.badgeBorder,
              }}
            />
            {option.legendLabel}
          </span>
        ))}
        <span className="session-cal__legend-item">
          <span className="session-cal__dot session-cal__dot--absent" />
          Vắng
        </span>
      </div>
    </div>
  );
};

export default SessionCal;
