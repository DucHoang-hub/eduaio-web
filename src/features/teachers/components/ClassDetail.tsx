import { EditOutlined } from '@ant-design/icons';
import { type FC, useState } from 'react';

import AppButton from '@/components/AppButton/AppButton';
import { MODE_SCREEN } from '@/constants/app.constants';
import type { TeacherClassItem } from '@/features/teachers/stores/teacherClass.store';

import ClassInfo from './ClassInfo';
import EditClassModal from './EditClassModal';

export type ClassDetailProps = {
  currentClass: TeacherClassItem;
};

const ClassDetail: FC<ClassDetailProps> = ({ currentClass }) => {
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  return (
    <>
      <ClassInfo
        key={`${currentClass.id}-${currentClass.classType}-${currentClass.className}-${currentClass.room}-${currentClass.organizationType}-${currentClass.teachingLocation}-${currentClass.description}`}
        modeScreen={MODE_SCREEN.DETAIL}
        initForm={currentClass}
        titleCard="Thông tin lớp học"
        extraAction={
          <AppButton
            type="primary"
            icon={<EditOutlined />}
            onClick={() => setIsEditModalOpen(true)}
          >
            Chỉnh sửa
          </AppButton>
        }
      />
      <EditClassModal
        open={isEditModalOpen}
        currentClass={currentClass}
        onCancel={() => setIsEditModalOpen(false)}
      />
    </>
  );
};

export default ClassDetail;
