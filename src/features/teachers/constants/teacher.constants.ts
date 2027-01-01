export const MAX_LENGTH_200 = 200;

export const SEMESTER = {
  FIRST: 'HK1',
  SECOND: 'HK2',
  FULL_YEAR: 'FULL_YEAR',
} as const;

export const SEMESTER_OPTIONS = [
  {
    label: 'Học kỳ 1',
    value: SEMESTER.FIRST,
  },
  {
    label: 'Học kỳ 2',
    value: SEMESTER.SECOND,
  },
  {
    label: 'Cả năm',
    value: SEMESTER.FULL_YEAR,
  },
];
export const CLASS_TYPE = {
  SCHOOL: 'SCHOOL',
  TUTOR: 'TUTOR',
} as const;

export const CLASS_TYPE_OPTIONS = [
  {
    label: 'Lớp trường học / Trung tâm',
    value: CLASS_TYPE.SCHOOL,
  },
  {
    label: 'Lớp gia sư / Dạy kèm',
    value: CLASS_TYPE.TUTOR,
  },
];

export const TEACHING_LOCATION_TYPE = {
  STUDENT_HOME: 'STUDENT_HOME',
  TUTOR_HOME: 'TUTOR_HOME',
  ONLINE: 'ONLINE',
  OTHER: 'OTHER',
} as const;

export const TEACHING_LOCATION_TYPE_OPTIONS = [
  {
    label: 'Tại nhà học sinh',
    value: TEACHING_LOCATION_TYPE.STUDENT_HOME,
  },
  {
    label: 'Tại nhà gia sư',
    value: TEACHING_LOCATION_TYPE.TUTOR_HOME,
  },
  {
    label: 'Học trực tuyến (Online)',
    value: TEACHING_LOCATION_TYPE.ONLINE,
  },
  {
    label: 'Địa điểm khác',
    value: TEACHING_LOCATION_TYPE.OTHER,
  },
];

export const CLASS_FORMAT_TYPE = {
  OFFLINE: 'OFFLINE',
  ONLINE: 'ONLINE',
  HYBRID: 'HYBRID',
} as const;

export const CLASS_FORMAT_TYPE_OPTIONS = [
  {
    label: 'Trực tiếp',
    value: CLASS_FORMAT_TYPE.OFFLINE,
  },
  {
    label: 'Trực tuyến',
    value: CLASS_FORMAT_TYPE.ONLINE,
  },
  {
    label: 'Kết hợp',
    value: CLASS_FORMAT_TYPE.HYBRID,
  },
];

export const TUTOR_FORMAT_TYPE_OPTIONS = [
  {
    label: 'Học trực tiếp (Offline)',
    value: CLASS_FORMAT_TYPE.OFFLINE,
  },
  {
    label: 'Học trực tuyến (Online)',
    value: CLASS_FORMAT_TYPE.ONLINE,
  },
];

export const SCHOOL_LEVEL = {
  PRIMARY: 'C1',
  SECONDARY: 'C2',
  HIGH: 'C3',
} as const;

export const SCHOOL_LEVEL_OPTIONS = [
  {
    label: 'Cấp 1',
    value: SCHOOL_LEVEL.PRIMARY,
  },
  {
    label: 'Cấp 2',
    value: SCHOOL_LEVEL.SECONDARY,
  },
  {
    label: 'Cấp 3',
    value: SCHOOL_LEVEL.HIGH,
  },
];

export const getGradeLevelOptions = (schoolLevel?: string) => {
  if (schoolLevel === SCHOOL_LEVEL.PRIMARY) {
    return [
      { label: 'Lớp 1', value: '1' },
      { label: 'Lớp 2', value: '2' },
      { label: 'Lớp 3', value: '3' },
      { label: 'Lớp 4', value: '4' },
      { label: 'Lớp 5', value: '5' },
    ];
  }
  if (schoolLevel === SCHOOL_LEVEL.SECONDARY) {
    return [
      { label: 'Lớp 6', value: '6' },
      { label: 'Lớp 7', value: '7' },
      { label: 'Lớp 8', value: '8' },
      { label: 'Lớp 9', value: '9' },
    ];
  }
  if (schoolLevel === SCHOOL_LEVEL.HIGH) {
    return [
      { label: 'Lớp 10', value: '10' },
      { label: 'Lớp 11', value: '11' },
      { label: 'Lớp 12', value: '12' },
    ];
  }
  return [];
};

export const STUDENT_GENDER = {
  MALE: 'Nam',
  FEMALE: 'Nữ',
  OTHER: 'Khác',
} as const;

export const STUDENT_GENDER_OPTIONS = [
  {
    label: 'Nam',
    value: STUDENT_GENDER.MALE,
  },
  {
    label: 'Nữ',
    value: STUDENT_GENDER.FEMALE,
  },
  {
    label: 'Khác',
    value: STUDENT_GENDER.OTHER,
  },
];

export const STUDENT_COLOR_PALETTE = [
  '#2563eb',
  '#16a34a',
  '#dc2626',
  '#9333ea',
  '#ea580c',
  '#0891b2',
  '#ca8a04',
  '#db2777',
  '#4f46e5',
  '#0d9488',
  '#65a30d',
  '#be123c',
] as const;

export const DEFAULT_SESSION_FEE = 150000;
