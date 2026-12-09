export const TeacherEndpoints = {
  GET_CLASS_YEARS: '/academic-years',
  GET_LIST: '/operation/teacher/search',
  POST_CLASS: '/classes',

  // 1. Nhóm Lớp học
  GET_CLASSES: '/classes',
  GET_CLASS_DETAIL: '/classes',
  UPDATE_CLASS: '/classes',
  DELETE_CLASS: '/classes',

  // 2. Nhóm Lịch học
  GET_SCHEDULES: '/classes/schedules',
  POST_SCHEDULE: '/classes/schedules',
  PUT_SCHEDULE: '/classes/schedules',
  DELETE_SCHEDULE: '/classes/schedules',

  // 3. Nhóm Học sinh theo lớp
  GET_CLASS_STUDENTS: '/classes/students',
  POST_CLASS_STUDENT: '/classes/students',
} as const;
