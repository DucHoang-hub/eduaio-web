import {
  CheckOutlined,
  DownloadOutlined,
  MessageOutlined,
  PlusOutlined,
  UploadOutlined,
} from '@ant-design/icons';
import { message, Upload } from 'antd';
import { type FC, useState } from 'react';

import AppButton from '@/components/AppButton/AppButton';
import { UploadField } from '@/components/Form';
import StudentListScreen from '@/features/teachers/screens/Class/StudentListScreen';

import { getStudentApiErrorMessage } from '../helpers/teacher.helpers';
import { validateStudentListFile } from '../schemas/teacher.schemas';
import { useImportClassStudents } from '../services/teacher.services';
import AddStudentModal from './AddStudentModal';

export type ClassStudentsProps = {
  classId?: string;
  classType?: 'SCHOOL' | 'TUTOR';
};

const ClassStudents: FC<ClassStudentsProps> = ({ classId, classType }) => {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [messageApi, contextHolder] = message.useMessage();
  const { mutate: importClassStudents, isPending: isImporting } =
    useImportClassStudents();

  const handleImportStudentFile = (file: File) => {
    if (isImporting) return Upload.LIST_IGNORE;

    const validationResult = validateStudentListFile(file);
    if (validationResult === Upload.LIST_IGNORE) {
      return Upload.LIST_IGNORE;
    }

    if (!classId) {
      messageApi.error('Không xác định được lớp học để nhập danh sách!');
      return Upload.LIST_IGNORE;
    }

    importClassStudents(
      { classId, file },
      {
        onSuccess: res => {
          messageApi.success(
            res?.message || 'Nhập danh sách học sinh thành công!'
          );
        },
        onError: error => {
          messageApi.error(getStudentApiErrorMessage(error));
        },
      }
    );

    return Upload.LIST_IGNORE;
  };

  return (
    <>
      {contextHolder}
      <div>
        <div className="mb-4 flex justify-end gap-2">
          <AppButton icon={<CheckOutlined />} size="middle">
            Điểm danh
          </AppButton>
          <AppButton icon={<MessageOutlined />} size="middle">
            Gửi thông báo
          </AppButton>
          <UploadField
            accept=".csv,.xlsx"
            showUploadList={false}
            beforeUpload={handleImportStudentFile}
            disabled={isImporting}
          >
            <AppButton
              icon={<UploadOutlined />}
              size="middle"
              loading={isImporting}
            >
              Nhập danh sách
            </AppButton>
          </UploadField>
          <AppButton icon={<DownloadOutlined />}>Xuất danh sách</AppButton>
        </div>
        <StudentListScreen
          classId={classId}
          classType={classType}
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
      </div>

      <AddStudentModal
        open={isAddModalOpen}
        classId={classId}
        classType={classType}
        onCancel={() => setIsAddModalOpen(false)}
      />
    </>
  );
};

export default ClassStudents;
