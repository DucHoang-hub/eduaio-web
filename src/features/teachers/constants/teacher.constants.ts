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
