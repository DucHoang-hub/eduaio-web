import { UserAddOutlined } from '@ant-design/icons';
import { InputNumber } from 'antd';
import { type FC, useEffect, useMemo } from 'react';

import AppButton from '@/components/AppButton/AppButton';
import AppMessage from '@/components/AppMessage/AppMessage';
import AppModal from '@/components/AppModal/AppModal';
import {
  AppForm,
  FormField,
  InputField,
  SelectField,
  useForm,
} from '@/components/Form';

import {
  CLASS_TYPE,
  DEFAULT_SESSION_FEE,
  STUDENT_GENDER_OPTIONS,
} from '../constants/teacher.constants';
import { getStudentApiErrorMessage } from '../helpers/teacher.helpers';
import { createAddStudentSchema } from '../schemas/teacher.schemas';
import { usePostClassStudent } from '../services/teacher.services';
import type { AddStudentFormValues } from '../types/teacher.types';
import {
  convertRequestCreateClassStudent,
  vndInputFormatter,
  vndInputParser,
} from '../utils/teachers.utils';
import StudentColorPicker from './StudentColorPicker';

export type AddStudentModalProps = {
  open: boolean;
  classId?: string;
  classType?: 'SCHOOL' | 'TUTOR';
  onCancel: () => void;
  onSuccess?: () => void;
};

const AddStudentModal: FC<AddStudentModalProps> = ({
  open,
  classId,
  classType,
  onCancel,
  onSuccess,
}) => {
  const [form] = useForm();
  const isTutor = classType === CLASS_TYPE.TUTOR;
  const schema = useMemo(() => createAddStudentSchema(isTutor), [isTutor]);
  const { mutate: postClassStudentMutation, isPending } = usePostClassStudent();

  useEffect(() => {
    if (open) {
      form.resetFields();
      form.setFieldsValue({ sessionFee: DEFAULT_SESSION_FEE, color: null });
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
      AppMessage.error('Không xác định được lớp học để thêm học sinh!');
      return;
    }

    const payload = convertRequestCreateClassStudent(classId, values, isTutor);

    postClassStudentMutation(payload, {
      onSuccess: () => {
        AppMessage.success('Thêm học sinh vào lớp thành công!');
        form.resetFields();
        onSuccess?.();
        onCancel();
      },
      onError: error => {
        AppMessage.error(getStudentApiErrorMessage(error));
      },
    });
  };

  return (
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
        schema={schema}
        layout="vertical"
        className="pt-2"
        initialValues={{ sessionFee: DEFAULT_SESSION_FEE, color: null }}
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <FormField name="name" label="Tên học sinh" showRequiredMark>
            <InputField placeholder="VD: Nguyễn Văn An" size="large" />
          </FormField>

          {!isTutor && (
            <FormField name="studentId" label="Mã học sinh" showRequiredMark>
              <InputField placeholder="VD: HS-2026001" size="large" />
            </FormField>
          )}

          {!isTutor && (
            <FormField name="idStudent" label="Mã sinh viên">
              <InputField placeholder="VD: SV-2026001" size="large" />
            </FormField>
          )}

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
            <InputField placeholder="VD: hocsinh@truong.edu.vn" size="large" />
          </FormField>

          <FormField
            name="sessionFee"
            label={
              isTutor
                ? 'Học phí / buổi (VNĐ)'
                : 'Học phí / buổi (VNĐ, tùy chọn)'
            }
          >
            <InputNumber
              className="w-full!"
              size="large"
              min={0}
              step={10000}
              placeholder="VD: 150.000"
              formatter={vndInputFormatter}
              parser={vndInputParser}
            />
          </FormField>

          <FormField
            name="color"
            label="Màu trên lịch"
            className="md:col-span-2"
          >
            <StudentColorPicker />
          </FormField>
        </div>
      </AppForm>
    </AppModal>
  );
};

export default AddStudentModal;
