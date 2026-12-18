import {
  CLASS_FORMAT_TYPE_OPTIONS,
  SCHOOL_LEVEL_OPTIONS,
  SEMESTER,
} from '../constants/teacher.constants';

/**
 * Format semester code or string to full user-friendly Vietnamese label
 * e.g. 'FULL_YEAR' -> 'Cả năm', 'HK1' -> 'Học kỳ 1', 'HK2' -> 'Học kỳ 2'
 */
export const formatSemester = (semester?: string): string => {
  if (!semester) return '';
  const trimmed = semester.trim();
  const upper = trimmed.toUpperCase();

  if (
    upper === 'FULL_YEAR' ||
    trimmed === SEMESTER.FULL_YEAR ||
    trimmed.toLowerCase() === 'cả năm'
  ) {
    return 'Cả năm';
  }
  if (
    upper === 'HK1' ||
    trimmed === SEMESTER.FIRST ||
    trimmed === '1' ||
    upper === 'HỌC KỲ 1' ||
    upper === 'HỌC KÌ 1'
  ) {
    return 'Học kỳ 1';
  }
  if (
    upper === 'HK2' ||
    trimmed === SEMESTER.SECOND ||
    trimmed === '2' ||
    upper === 'HỌC KỲ 2' ||
    upper === 'HỌC KÌ 2'
  ) {
    return 'Học kỳ 2';
  }
  return trimmed;
};

/**
 * Format grade level to always include prefix 'Khối'
 * e.g. '10' -> 'Khối 10', 'Khối 10' -> 'Khối 10'
 */
export const formatGradeLevel = (gradeLevel?: string): string => {
  if (!gradeLevel) return '';
  const trimmed = gradeLevel.trim();
  if (/^khối\s+/i.test(trimmed)) {
    return trimmed;
  }
  return `Khối ${trimmed}`;
};

/**
 * Format school level code to friendly Vietnamese label
 * e.g. 'C1' -> 'Cấp 1', 'C2' -> 'Cấp 2', 'C3' -> 'Cấp 3'
 */
export const formatSchoolLevel = (schoolLevel?: string): string => {
  if (!schoolLevel) return '';
  const found = SCHOOL_LEVEL_OPTIONS.find(opt => opt.value === schoolLevel);
  return found ? found.label : schoolLevel;
};

/**
 * Format organization type code to friendly Vietnamese label
 * e.g. 'OFFLINE' -> 'Trực tiếp', 'ONLINE' -> 'Trực tuyến', 'HYBRID' -> 'Kết hợp'
 */
export const formatOrganizationType = (type?: string): string => {
  if (!type) return '';
  const found = CLASS_FORMAT_TYPE_OPTIONS.find(opt => opt.value === type);
  return found ? found.label : type;
};

/**
 * Format teaching location type to friendly Vietnamese label
 * e.g. 'STUDENT_HOME' -> 'Tại nhà học sinh'
 */
export const formatTeachingLocation = (type?: string): string => {
  if (!type) return '';
  const mapping: Record<string, string> = {
    STUDENT_HOME: 'Tại nhà học sinh',
    TUTOR_HOME: 'Tại nhà gia sư',
    ONLINE: 'Học Trực tuyến',
    OTHER: 'Địa điểm khác',
  };
  return mapping[type] || type;
};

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

export const getStudentApiErrorMessage = (error: unknown): string => {
  if (!error || typeof error !== 'object') {
    return 'Thêm học sinh thất bại, vui lòng thử lại!';
  }

  const err = error as ApiErrorLike;
  const detail = err.detail ?? err.response?.data?.detail;

  if (Array.isArray(detail) && detail.length > 0 && detail[0]?.msg) {
    return detail[0].msg;
  }

  if (typeof detail === 'string' && detail.trim()) {
    return detail.replace(/^Value error,\s*/i, '');
  }

  const msg = err.message ?? err.response?.data?.message;
  if (typeof msg === 'string' && msg.trim()) {
    return msg;
  }

  return 'Thêm học sinh thất bại, vui lòng thử lại!';
};
