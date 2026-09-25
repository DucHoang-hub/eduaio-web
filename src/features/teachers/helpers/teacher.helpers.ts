import { SEMESTER } from '../constants/teacher.constants';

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
