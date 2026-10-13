import {
  CheckOutlined,
  DownloadOutlined,
  MessageOutlined,
} from '@ant-design/icons';
import { message } from 'antd';
import type { FC } from 'react';

import AppButton from '@/components/AppButton/AppButton';
import { AppForm } from '@/components/Form';
import StudentListScreen from '@/features/teachers/screens/Class/StudentListScreen';

export type ClassStudentsProps = {
  classId?: string;
};

const ClassStudents: FC<ClassStudentsProps> = ({ classId }) => {
  return (
    <AppForm>
      <div className="mb-4 flex justify-end gap-2">
        <AppButton
          icon={<CheckOutlined />}
          size="middle"
          onClick={() => message.info('Mở chức năng điểm danh')}
        >
          Điểm danh
        </AppButton>
        <AppButton
          icon={<MessageOutlined />}
          size="middle"
          onClick={() => message.info('Mở chức năng gửi thông báo')}
        >
          Gửi thông báo
        </AppButton>
        <AppButton
          icon={<DownloadOutlined />}
          size="middle"
          onClick={() => message.info('Bắt đầu xuất danh sách học sinh')}
        >
          Xuất danh sách
        </AppButton>
      </div>
      <StudentListScreen
        classId={classId}
        autoLoad
        showAttendance
        hideTitle
        embedded
        hiddenSearchFields={['class']}
      />
    </AppForm>
  );
};

export default ClassStudents;
