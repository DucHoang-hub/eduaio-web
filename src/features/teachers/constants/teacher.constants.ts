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
