import './CreateBoardModal.css';

import { PlusOutlined } from '@ant-design/icons';
import { message } from 'antd';
import { type FC, useEffect } from 'react';

import AppButton from '@/components/AppButton/AppButton';
import AppModal from '@/components/AppModal/AppModal';
import {
  AppForm,
  FormField,
  InputField,
  TextAreaField,
  useForm,
} from '@/components/Form';

import { getWorkspaceApiErrorMessage } from '../../helpers/workspace.helpers';
import {
  createBoardInitValues,
  createBoardSchema,
} from '../../schemas/workspace.schemas';
import { usePostBoard } from '../../services/workspace.services';
import type { CreateBoardFormValues } from '../../types/workspace.types';
import { convertRequestCreateBoard } from '../../utils/workspace.utils';

export type CreateBoardModalProps = {
  open: boolean;
  onCancel: () => void;
};

const CreateBoardModal: FC<CreateBoardModalProps> = ({ open, onCancel }) => {
  const [form] = useForm();
  const [messageApi, contextHolder] = message.useMessage();
  const { mutate: postBoardMutation, isPending } = usePostBoard();

  useEffect(() => {
    if (!open) return;
    form.setFieldsValue(createBoardInitValues);
  }, [open, form]);

  const handleSubmit = async () => {
    if (isPending) return;

    let values: CreateBoardFormValues;
    try {
      values = (await form.validateFields()) as CreateBoardFormValues;
    } catch {
      return;
    }

    const payload = convertRequestCreateBoard(values);

    postBoardMutation(payload, {
      onSuccess: created => {
        messageApi.success(`Đã tạo không gian "${created.boardName}"!`);
        form.resetFields();
        onCancel();
      },
      onError: error => {
        messageApi.error(
          getWorkspaceApiErrorMessage(error, 'Không thể tạo không gian mới!')
        );
      },
    });
  };

  return (
    <>
      {contextHolder}
      <AppModal
        title="Tạo không gian Board mới"
        open={open}
        width={520}
        onCancel={isPending ? undefined : onCancel}
        closable={!isPending}
        keyboard={!isPending}
        footer={[
          <AppButton key="cancel" disabled={isPending} onClick={onCancel}>
            Hủy
          </AppButton>,
          <AppButton
            key="submit"
            type="primary"
            icon={<PlusOutlined />}
            loading={isPending}
            onClick={handleSubmit}
          >
            Tạo không gian
          </AppButton>,
        ]}
      >
        <div className="create-board-modal-body">
          <AppForm
            form={form}
            schema={createBoardSchema}
            layout="vertical"
            initialValues={createBoardInitValues}
          >
            <div className="space-y-4">
              <FormField
                name="boardName"
                label="Tên không gian"
                showRequiredMark
              >
                <InputField
                  size="large"
                  placeholder="VD: Kế hoạch giảng dạy tuần 12"
                />
              </FormField>

              <FormField name="description" label="Mô tả ngắn">
                <TextAreaField
                  rows={3}
                  placeholder="Mô tả mục tiêu hoặc phạm vi làm việc của không gian..."
                />
              </FormField>
            </div>
          </AppForm>
        </div>
      </AppModal>
    </>
  );
};

export default CreateBoardModal;
