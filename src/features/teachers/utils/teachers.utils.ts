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
  idStudent: values.idStudent?.trim() ?? '',
  phone: values.phone?.trim() ?? '',
  email: values.email?.trim() ?? '',
  gender: values.gender ?? '',
});
