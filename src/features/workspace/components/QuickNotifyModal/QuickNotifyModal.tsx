import './QuickNotifyModal.css';

import { SendOutlined } from '@ant-design/icons';
import { message } from 'antd';
import { type FC, useEffect, useMemo } from 'react';

import AppButton from '@/components/AppButton/AppButton';
import AppModal from '@/components/AppModal/AppModal';
import {
  AppForm,
  FormField,
  InputField,
  RadioGroupField,
  SelectField,
  TextAreaField,
  useForm,
} from '@/components/Form';
import { useGetClasses } from '@/features/teachers/services/teacher.services';

import {
  NOTIFY_CHANNEL_OPTIONS,
  NOTIFY_RECIPIENT_OPTIONS,
} from '../../constants/workspace.constants';
import { getWorkspaceApiErrorMessage } from '../../helpers/workspace.helpers';
import {
  quickNotifyInitValues,
  quickNotifySchema,
} from '../../schemas/workspace.schemas';
import { useSendQuickNotify } from '../../services/workspace.services';
import type { QuickNotifyFormValues } from '../../types/workspace.types';
import { convertRequestQuickNotify } from '../../utils/workspace.utils';

export type QuickNotifyModalProps = {
  open: boolean;
  onCancel: () => void;
};

const QuickNotifyModal: FC<QuickNotifyModalProps> = ({ open, onCancel }) => {
  const [form] = useForm();
  const [messageApi, contextHolder] = message.useMessage();
  const { data: classes = [] } = useGetClasses({ enabled: open });
  const { mutate: sendQuickNotifyMutation, isPending } = useSendQuickNotify();

  const classOptions = useMemo(
    () =>
      classes.map(cls => ({
        label: `${cls.className} (${cls.classCode})`,
        value: cls.id,
      })),
    [classes]
  );

  useEffect(() => {
    if (!open) return;
    form.setFieldsValue(quickNotifyInitValues);
  }, [open, form]);

  const handleSubmit = async () => {
    if (isPending) return;

    let values: QuickNotifyFormValues;
    try {
      values = (await form.validateFields()) as QuickNotifyFormValues;
    } catch {
      return;
    }

    const payload = convertRequestQuickNotify(values);

    sendQuickNotifyMutation(payload, {
      onSuccess: res => {
        messageApi.success(
          `Đã gửi thông báo qua ${payload.channel} (${res.sentCount} lượt nhận)!`
        );
        form.resetFields();
        onCancel();
      },
      onError: error => {
        messageApi.error(
          getWorkspaceApiErrorMessage(error, 'Gửi thông báo nhanh thất bại!')
        );
      },
    });
  };

  return (
    <>
      {contextHolder}
      <AppModal
        title="Gửi thông báo nhanh cho Phụ huynh / Học sinh"
        open={open}
        width={600}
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
            icon={<SendOutlined />}
            loading={isPending}
            onClick={handleSubmit}
          >
            Gửi thông báo
          </AppButton>,
        ]}
      >
        <div className="quick-notify-modal-body">
          <AppForm
            form={form}
            schema={quickNotifySchema}
            layout="vertical"
            initialValues={quickNotifyInitValues}
          >
            <div className="space-y-4">
              <FormField name="classId" label="Lớp học áp dụng (tùy chọn)">
                <SelectField
                  size="large"
                  allowClear
                  placeholder="Chọn lớp học hoặc để trống để gửi chung"
                  options={classOptions}
                />
              </FormField>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <FormField
                  name="recipientType"
                  label="Đối tượng nhận"
                  showRequiredMark
                >
                  <RadioGroupField options={NOTIFY_RECIPIENT_OPTIONS} />
                </FormField>

                <FormField name="channel" label="Kênh gửi" showRequiredMark>
                  <RadioGroupField options={NOTIFY_CHANNEL_OPTIONS} />
                </FormField>
              </div>

              <FormField
                name="title"
                label="Tiêu đề thông báo"
                showRequiredMark
              >
                <InputField
                  size="large"
                  placeholder="VD: Nhắc lịch kiểm tra giữa kỳ tuần này"
                />
              </FormField>

              <FormField
                name="content"
                label="Nội dung chi tiết"
                showRequiredMark
              >
                <TextAreaField
                  rows={4}
                  placeholder="Nhập nội dung cần thông báo tới phụ huynh và học sinh..."
                />
              </FormField>
            </div>
          </AppForm>
        </div>
      </AppModal>
    </>
  );
};

export default QuickNotifyModal;
