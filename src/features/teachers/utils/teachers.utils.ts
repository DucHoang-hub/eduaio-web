import type {
  AddStudentFormValues,
  CreateClassStudentRequest,
} from '../types/teacher.types';

export const formatVndCurrency = (amount?: number | null): string => {
  if (amount === null || amount === undefined || !Number.isFinite(amount)) {
    return '—';
  }
  return `${Math.round(amount)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, '.')} đ`;
};

export const vndInputFormatter = (value?: string | number): string => {
  if (value === undefined || value === null || value === '') return '';
  return String(value).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
};

export const vndInputParser = (value?: string): string => {
  if (!value) return '';
  return value.replace(/\./g, '').replace(/[^\d]/g, '');
};

export const convertRequestCreateClassStudent = (
  classId: string,
  values: AddStudentFormValues,
  isTutor = false
): CreateClassStudentRequest => {
  const payload: CreateClassStudentRequest = {
    classId,
    name: values.name.trim(),
    phone: values.phone?.trim() || undefined,
    email: values.email?.trim() || undefined,
    gender: values.gender || undefined,
  };

  if (!isTutor) {
    const trimmedStudentId = values.studentId?.trim();
    const trimmedIdStudent = values.idStudent?.trim();
    if (trimmedStudentId) payload.studentId = trimmedStudentId;
    if (trimmedIdStudent) payload.idStudent = trimmedIdStudent;
  }

  if (
    typeof values.sessionFee === 'number' &&
    Number.isFinite(values.sessionFee)
  ) {
    payload.sessionFee = values.sessionFee;
  }

  const trimmedColor = values.color?.trim();
  if (trimmedColor) {
    payload.color = trimmedColor;
  }

  return payload;
};
