import { CalendarOutlined, LockOutlined } from '@ant-design/icons';
import { Button, Tooltip } from 'antd';
import { type CSSProperties, type FC, useMemo } from 'react';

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
import type { SessionRecord } from '../types/mr.types';
import { formatMonthLabel } from '../utils/qr.utils';

export type SessionCalProps = {
  month: string;
  sessions: SessionRecord[];
  compact?: boolean;
  locked?: boolean;
  onOpenSchedule?: () => void;
};

const SessionCal: FC<SessionCalProps> = ({
  month,
  sessions,
  compact = false,
  locked = false,
  onOpenSchedule,
}) => {
  const grid = useMemo(() => buildCalendarMonthGrid(month), [month]);
  const sessionMap = useMemo(() => {
    const map = new Map<string, SessionRecord>();
    sessions.forEach(item => {
      if (item.date) map.set(item.date, item);
    });
    return map;
  }, [sessions]);

  const buildTooltipText = (
    dateStr: string,
    session?: SessionRecord
  ): string => {
    if (!session) return '';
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
        locked && 'session-cal--locked'
      )}
    >
      <div
        className={cn(
          'session-cal__head',
          locked && 'session-cal__head--locked'
        )}
      >
        <span className="session-cal__title">
          Lịch học tháng {formatMonthLabel(month)}
        </span>
        {locked && (
          <span className="session-cal__lock-meta">
            <LockOutlined /> Đồng bộ từ Lịch trình
          </span>
        )}
        {locked && onOpenSchedule && (
          <Button
            type="link"
            size="small"
            className="session-cal__schedule-btn"
            icon={<CalendarOutlined />}
            onClick={onOpenSchedule}
          >
            Sửa trong Lịch trình
          </Button>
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

          const dayBadge = (
            <span
              className={cn(
                'session-cal__day',
                attended && 'session-cal__day--attended',
                absent && 'session-cal__day--absent'
              )}
              style={badgeStyle}
              aria-label={tooltipTitle || `Ngày ${day}`}
            >
              {day}
            </span>
          );

          return (
            <span key={dateStr} className="session-cal__cell">
              {tooltipTitle ? (
                <Tooltip title={tooltipTitle}>{dayBadge}</Tooltip>
              ) : (
                dayBadge
              )}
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
