import type {
  AddStudentFormValues,
  CreateClassStudentRequest,
} from '../types/teacher.types';

export const convertRequestCreateClassStudent = (
  classId: string,
  values: AddStudentFormValues
): CreateClassStudentRequest => ({
  classId,
  studentId: values.studentId.trim(),
  name: values.name.trim(),
  idStudent: values.idStudent?.trim() || undefined,
  phone: values.phone?.trim() || undefined,
  email: values.email?.trim() || undefined,
  gender: values.gender || undefined,
});
