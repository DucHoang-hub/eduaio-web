import type { FC } from 'react';

import { MODE_SCREEN } from '@/constants/app.constants';
import type { TeacherClassItem } from '@/features/teachers/stores/teacherClass.store';

import ClassInfo from './ClassInfo';

export type ClassDetailProps = {
  currentClass: TeacherClassItem;
};

const ClassDetail: FC<ClassDetailProps> = ({ currentClass }) => {
  return (
    <ClassInfo
      key={currentClass.id}
      modeScreen={MODE_SCREEN.DETAIL}
      initForm={currentClass}
      titleCard="Thông tin lớp học"
    />
  );
};

export default ClassDetail;
