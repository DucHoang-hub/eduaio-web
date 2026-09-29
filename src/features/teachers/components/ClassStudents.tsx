import type { FC } from 'react';

import StudentListScreen from '@/features/teachers/screens/Class/StudentListScreen';

const ClassStudents: FC = () => {
  return (
    <StudentListScreen
      autoLoad
      showAttendance
      hideTitle
      embedded
      hiddenSearchFields={['class']}
    />
  );
};

export default ClassStudents;
