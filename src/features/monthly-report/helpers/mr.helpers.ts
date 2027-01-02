import type {
  AttendanceStatus,
  DailyFeedbackRecord,
  HomeworkStatus,
  ReviewSuggestionItem,
  SessionRecord,
} from '../types/mr.types';

type ApiErrorLike = {
  message?: string;
  detail?: string | Array<{ msg?: string }>;
  response?: {
    data?: {
      message?: string;
      detail?: string | Array<{ msg?: string }>;
    };
  };
};

export const getMonthlyReportApiErrorMessage = (
  error: unknown,
  fallback = 'Thao tác thất bại, vui lòng thử lại!'
): string => {
  if (!error || typeof error !== 'object') {
    return fallback;
  }

  const err = error as ApiErrorLike;
  const detail = err.detail ?? err.response?.data?.detail;

  if (Array.isArray(detail) && detail.length > 0 && detail[0]?.msg) {
    return detail[0].msg.replace(/^Value error,\s*/i, '');
  }

  if (typeof detail === 'string' && detail.trim()) {
    return detail.replace(/^Value error,\s*/i, '');
  }

  const msg = err.message ?? err.response?.data?.message;
  if (typeof msg === 'string' && msg.trim()) {
    return msg;
  }

  return fallback;
};

export const formatShortDateVi = (dateStr: string): string => {
  const parts = dateStr.split('-');
  if (parts.length !== 3) return dateStr;
  return `${parts[2]}/${parts[1]}`;
};

export const formatFullDateVi = (dateStr: string): string => {
  const parts = dateStr.split('-');
  if (parts.length !== 3) return dateStr;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
};

export const normalizeSessionRecord = (raw: unknown): SessionRecord | null => {
  if (!raw || typeof raw !== 'object') return null;
  const rec = raw as Record<string, unknown>;
  const date = String(rec.date ?? rec.sessionDate ?? '').trim();
  if (!date) return null;

  const rawAtt = String(rec.attendanceStatus ?? 'PRESENT').toUpperCase();
  const attendanceStatus: AttendanceStatus =
    rawAtt === 'ABSENT' || rawAtt === 'LATE' ? rawAtt : 'PRESENT';

  const rawHw = String(rec.homeworkStatus ?? 'COMPLETE').toUpperCase();
  const homeworkStatus: HomeworkStatus =
    rawHw === 'INCOMPLETE' || rawHw === 'NOT_DONE' ? rawHw : 'COMPLETE';

  const id =
    typeof rec.id === 'number' && Number.isFinite(rec.id) ? rec.id : undefined;
  const note =
    typeof rec.note === 'string' && rec.note.trim()
      ? rec.note.trim()
      : undefined;

  return {
    id,
    date,
    attendanceStatus,
    homeworkStatus,
    note,
  };
};

export const normalizeSessionRecords = (raw: unknown): SessionRecord[] => {
  if (!Array.isArray(raw)) return [];
  return raw
    .map(normalizeSessionRecord)
    .filter((item): item is SessionRecord => Boolean(item))
    .sort((a, b) => a.date.localeCompare(b.date));
};

export const mapDailyFeedbackToSession = (
  feedback: DailyFeedbackRecord
): SessionRecord => ({
  id: feedback.id,
  date: feedback.sessionDate,
  attendanceStatus: feedback.attendanceStatus,
  homeworkStatus: feedback.homeworkStatus,
  note: feedback.note?.trim() || undefined,
});

export const isAttendedStatus = (status: AttendanceStatus): boolean =>
  status === 'PRESENT' || status === 'LATE';

export const countAttendedSessions = (sessions: SessionRecord[]): number =>
  sessions.filter(item => isAttendedStatus(item.attendanceStatus)).length;

export interface GroupedHomeworkSessions {
  COMPLETE: SessionRecord[];
  INCOMPLETE: SessionRecord[];
  NOT_DONE: SessionRecord[];
  ABSENT: SessionRecord[];
}

export const groupSessionsByHomework = (
  sessions: SessionRecord[]
): GroupedHomeworkSessions => {
  const sorted = [...sessions].sort((a, b) => a.date.localeCompare(b.date));
  const grouped: GroupedHomeworkSessions = {
    COMPLETE: [],
    INCOMPLETE: [],
    NOT_DONE: [],
    ABSENT: [],
  };

  for (const session of sorted) {
    if (!isAttendedStatus(session.attendanceStatus)) {
      grouped.ABSENT.push(session);
      continue;
    }
    grouped[session.homeworkStatus].push(session);
  }

  return grouped;
};

export const derivePrimaryHomeworkStatus = (
  sessions: SessionRecord[]
): HomeworkStatus => {
  const grouped = groupSessionsByHomework(sessions);
  if (grouped.NOT_DONE.length > 0) return 'NOT_DONE';
  if (grouped.INCOMPLETE.length > 0) return 'INCOMPLETE';
  return 'COMPLETE';
};

export const formatSessionItemText = (session: SessionRecord): string => {
  const dateLabel = formatShortDateVi(session.date);
  return session.note ? `${dateLabel} (${session.note})` : dateLabel;
};

export interface CalendarMonthGrid {
  year: number;
  monthIndex: number; // 0-11
  daysInMonth: number;
  leadingEmptyCells: number;
  weeks: Array<Array<number | null>>;
}

export const buildCalendarMonthGrid = (month: string): CalendarMonthGrid => {
  const [rawYear, rawMonth] = month.split('-');
  const now = new Date();
  const year = Number(rawYear) || now.getFullYear();
  const monthNum = Number(rawMonth) || now.getMonth() + 1;
  const monthIndex = Math.min(11, Math.max(0, monthNum - 1));

  const firstDay = new Date(year, monthIndex, 1);
  const leadingEmptyCells = (firstDay.getDay() + 6) % 7; // Monday = 0
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();

  const cells: Array<number | null> = [];
  for (let i = 0; i < leadingEmptyCells; i += 1) {
    cells.push(null);
  }
  for (let day = 1; day <= daysInMonth; day += 1) {
    cells.push(day);
  }
  while (cells.length % 7 !== 0) {
    cells.push(null);
  }

  const weeks: Array<Array<number | null>> = [];
  for (let i = 0; i < cells.length; i += 7) {
    weeks.push(cells.slice(i, i + 7));
  }

  return { year, monthIndex, daysInMonth, leadingEmptyCells, weeks };
};

export const toIsoDateString = (
  year: number,
  monthIndex: number,
  day: number
): string => {
  const m = String(monthIndex + 1).padStart(2, '0');
  const d = String(day).padStart(2, '0');
  return `${year}-${m}-${d}`;
};

export const buildVerifiedPaymentSummary = (params: {
  paymentMethod?: 'TRANSFER' | 'CASH';
  transactionRef?: string;
}): string => {
  if (params.paymentMethod === 'CASH') {
    return 'Đã đối soát • Tiền mặt';
  }
  const ref = params.transactionRef?.trim();
  return ref ? `Đã đối soát • Mã GD: ${ref}` : 'Đã đối soát • Chuyển khoản';
};

const hashStringToSeed = (input: string): number => {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
};

const createMulberry32 = (seed: number): (() => number) => {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

export const getMonthlySuggestions = (
  pool: ReviewSuggestionItem[],
  month: string,
  seedKey: string,
  shuffleNonce = 0,
  count = 5,
  pinnedIds: string[] = []
): ReviewSuggestionItem[] => {
  const rng = createMulberry32(
    hashStringToSeed(`${month}::${seedKey}::${shuffleNonce}`)
  );
  const shuffled = [...pool];
  for (let i = shuffled.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  const picked = shuffled.slice(0, Math.min(count, shuffled.length));
  if (pinnedIds.length === 0) return picked;

  const pickedIds = new Set(picked.map(item => item.id));
  const pinnedSet = new Set(pinnedIds);
  const pinnedExtras = pool.filter(
    item => pinnedSet.has(item.id) && !pickedIds.has(item.id)
  );

  return [...picked, ...pinnedExtras];
};
