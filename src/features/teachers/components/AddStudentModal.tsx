import { UserAddOutlined } from '@ant-design/icons';
import { message } from 'antd';
import { type FC, useEffect } from 'react';

import AppButton from '@/components/AppButton/AppButton';
import AppModal from '@/components/AppModal/AppModal';
import {
  AppForm,
  FormField,
  InputField,
  SelectField,
  useForm,
} from '@/components/Form';

import { STUDENT_GENDER_OPTIONS } from '../constants/teacher.constants';
import { getStudentApiErrorMessage } from '../helpers/teacher.helpers';
import { addStudentSchema } from '../schemas/teacher.schemas';
import { usePostClassStudent } from '../services/teacher.services';
import type { AddStudentFormValues } from '../types/teacher.types';
import { convertRequestCreateClassStudent } from '../utils/teachers.utils';

export type AddStudentModalProps = {
  open: boolean;
  classId?: string;
  onCancel: () => void;
  onSuccess?: () => void;
};

const AddStudentModal: FC<AddStudentModalProps> = ({
  open,
  classId,
  onCancel,
  onSuccess,
}) => {
  const [form] = useForm();
  const [messageApi, contextHolder] = message.useMessage();
  const { mutate: postClassStudentMutation, isPending } = usePostClassStudent();

  useEffect(() => {
    if (open) {
      form.resetFields();
    }
  }, [open, form]);

  const handleSubmit = async () => {
    if (isPending) return;

    let values: AddStudentFormValues;
    try {
      values = (await form.validateFields()) as AddStudentFormValues;
    } catch {
      return;
    }

    if (!classId) {
      messageApi.error('Không xác định được lớp học để thêm học sinh!');
      return;
    }

    const payload = convertRequestCreateClassStudent(classId, values);

    postClassStudentMutation(payload, {
      onSuccess: () => {
        messageApi.success('Thêm học sinh vào lớp thành công!');
        form.resetFields();
        onSuccess?.();
        onCancel();
      },
      onError: error => {
        messageApi.error(getStudentApiErrorMessage(error));
      },
    });
  };

  return (
    <>
      {contextHolder}
      <AppModal
        title="Thêm học sinh mới"
        open={open}
        onCancel={isPending ? undefined : onCancel}
        closable={!isPending}
        keyboard={!isPending}
        width={640}
        footer={[
          <AppButton key="cancel" disabled={isPending} onClick={onCancel}>
            Hủy
          </AppButton>,
          <AppButton
            key="submit"
            type="primary"
            icon={<UserAddOutlined />}
            loading={isPending}
            onClick={handleSubmit}
          >
            Thêm học sinh
          </AppButton>,
        ]}
      >
        <AppForm
          form={form}
          schema={addStudentSchema}
          layout="vertical"
          className="pt-2"
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <FormField name="name" label="Tên học sinh" showRequiredMark>
              <InputField placeholder="VD: Nguyễn Văn An" size="large" />
            </FormField>

            <FormField name="studentId" label="Mã học sinh" showRequiredMark>
              <InputField placeholder="VD: HS-2026001" size="large" />
            </FormField>

            <FormField name="idStudent" label="Mã sinh viên">
              <InputField placeholder="VD: SV-2026001" size="large" />
            </FormField>

            <FormField name="gender" label="Giới tính">
              <SelectField
                options={STUDENT_GENDER_OPTIONS}
                placeholder="Chọn giới tính"
                size="large"
                allowClear
              />
            </FormField>

            <FormField name="phone" label="Số điện thoại">
              <InputField placeholder="VD: 0912345678" size="large" />
            </FormField>

            <FormField name="email" label="Email">
              <InputField
                placeholder="VD: hocsinh@truong.edu.vn"
                size="large"
              />
            </FormField>
          </div>
        </AppForm>
      </AppModal>
    </>
  );
};

export default AddStudentModal;
