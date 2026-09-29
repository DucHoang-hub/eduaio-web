import dayjs from 'dayjs';
import { type FC, useEffect } from 'react';

import AppButton from '@/components/AppButton/AppButton';
import AppModal from '@/components/AppModal/AppModal';
import {
  AppForm,
  DatePickerField,
  FormField,
  InputField,
  TextAreaField,
  TimePickerField,
  useForm,
} from '@/components/Form';

import { scheduleSchema } from '../schemas/teacher.schemas';

export type ScheduleItem = {
  id: string;
  date: string;
  startTime: string;
  endTime: string;
  content: string;
  room?: string;
};

export type ScheduleModalProps = {
  open: boolean;
  editingSchedule?: ScheduleItem | null;
  onCancel: () => void;
  onSave: (schedule: ScheduleItem) => void;
  defaultRoom?: string;
};

const ScheduleModal: FC<ScheduleModalProps> = ({
  open,
  editingSchedule,
  onCancel,
  onSave,
  defaultRoom = 'Phòng 402',
}) => {
  const [form] = useForm();

  useEffect(() => {
    if (!open) return;

    if (editingSchedule) {
      form.setFieldsValue({
        date: dayjs(editingSchedule.date),
        startTime: dayjs(editingSchedule.startTime, 'HH:mm'),
        endTime: dayjs(editingSchedule.endTime, 'HH:mm'),
        content: editingSchedule.content,
        room: editingSchedule.room,
      });
    } else {
      form.resetFields();
      form.setFieldsValue({
        date: dayjs(),
        startTime: dayjs('08:00', 'HH:mm'),
        endTime: dayjs('09:30', 'HH:mm'),
        content: '',
        room: defaultRoom,
      });
    }
  }, [open, editingSchedule, defaultRoom, form]);

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      const formattedDate = values.date.format('YYYY-MM-DD');
      const startTime = values.startTime.format('HH:mm');
      const endTime = values.endTime.format('HH:mm');

      const item: ScheduleItem = {
        id: editingSchedule?.id || `schedule-${Date.now()}`,
        date: formattedDate,
        startTime,
        endTime,
        content: values.content,
        room: values.room,
      };

      onSave(item);
      form.resetFields();
    } catch {
      // Form validation failed
    }
  };

  const isEditing = Boolean(editingSchedule);

  return (
    <AppModal
      title={isEditing ? 'Chỉnh sửa thông tin buổi học' : 'Thêm buổi học mới'}
      open={open}
      onCancel={onCancel}
      footer={[
        <AppButton key="cancel" onClick={onCancel}>
          Hủy
        </AppButton>,
        <AppButton key="submit" type="primary" onClick={handleSubmit}>
          {isEditing ? 'Lưu thay đổi' : 'Thêm buổi học'}
        </AppButton>,
      ]}
    >
      <AppForm
        form={form}
        schema={scheduleSchema}
        className="flex gap-16 flex-col"
      >
        <div className="grid min-width-640 gap-16">
          <FormField name="date" label="Chọn ngày học" showRequiredMark>
            <DatePickerField
              format="DD/MM/YYYY"
              placeholder="Chọn ngày học"
              className="w-full!"
            />
          </FormField>

          <div className="flex flex-8 gap-8">
            <FormField name="startTime" label="Giờ bắt đầu" showRequiredMark>
              <TimePickerField
                format="HH:mm"
                placeholder="Bắt đầu"
                className="w-full!"
              />
            </FormField>

            <FormField name="endTime" label="Giờ kết thúc" showRequiredMark>
              <TimePickerField
                format="HH:mm"
                placeholder="Kết thúc"
                className="w-full!"
              />
            </FormField>
          </div>
        </div>

        <FormField name="content" label="Nội dung buổi học" showRequiredMark>
          <TextAreaField
            rows={3}
            maxLength={200}
            showCount
            placeholder="VD: Chuyên đề Giải tích - Ứng dụng đạo hàm, làm bài tập chương 2..."
          />
        </FormField>

        <FormField name="room" label="Phòng học (tùy chọn)">
          <InputField placeholder="VD: Phòng 402 hoặc Google Meet" />
        </FormField>
      </AppForm>
    </AppModal>
  );
};

export default ScheduleModal;
