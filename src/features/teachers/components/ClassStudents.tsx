import {
  CheckOutlined,
  DownloadOutlined,
  MessageOutlined,
  PlusOutlined,
  UploadOutlined,
} from '@ant-design/icons';
import { type FC, useState } from 'react';

import AppButton from '@/components/AppButton/AppButton';
import { AppForm, UploadField } from '@/components/Form';
import StudentListScreen from '@/features/teachers/screens/Class/StudentListScreen';

import AddStudentModal from './AddStudentModal';

export type ClassStudentsProps = {
  classId?: string;
};

const ClassStudents: FC<ClassStudentsProps> = ({ classId }) => {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  return (
    <>
      <AppForm>
        <div className="mb-4 flex justify-end gap-2">
          <AppButton icon={<CheckOutlined />} size="middle">
            Điểm danh
          </AppButton>
          <AppButton icon={<MessageOutlined />} size="middle">
            Gửi thông báo
          </AppButton>
          <UploadField>
            <AppButton icon={<UploadOutlined />} size="middle">
              Nhập danh sách
            </AppButton>
          </UploadField>
          <AppButton icon={<DownloadOutlined />}>Xuất danh sách</AppButton>
        </div>
        <StudentListScreen
          classId={classId}
          autoLoad
          showAttendance
          hideTitle
          embedded
          hiddenSearchFields={['class']}
        />
        <div className="mt-5 flex justify-end ">
          <AppButton
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => setIsAddModalOpen(true)}
          >
            Thêm học sinh
          </AppButton>
        </div>
      </AppForm>

      <AddStudentModal
        open={isAddModalOpen}
        classId={classId}
        onCancel={() => setIsAddModalOpen(false)}
      />
    </>
  );
};

export default ClassStudents;
