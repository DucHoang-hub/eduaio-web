import {
  ClockCircleOutlined,
  DeleteOutlined,
  EditOutlined,
  EnvironmentOutlined,
  PlusOutlined,
} from '@ant-design/icons';
import { useQueryClient } from '@tanstack/react-query';
import { Empty, message, Popconfirm } from 'antd';
import dayjs from 'dayjs';
import { type FC, useMemo, useState } from 'react';

import AppButton from '@/components/AppButton/AppButton';
import AppCard from '@/components/AppCard/AppCard';

import { getWeekdayLabel } from '../schemas/teacher.schemas';
import {
  useDeleteSchedule,
  useGetClassSchedules,
  usePostSchedule,
  usePutSchedule,
} from '../services/teacher.services';
import type { ScheduleItemDto } from '../types/teacher.types';
import ScheduleModal, { type ScheduleItem } from './ScheduleModal';

export type ClassScheduleProps = {
  defaultRoom?: string;
  classId?: string;
};

const ClassSchedule: FC<ClassScheduleProps> = ({ defaultRoom, classId }) => {
  const queryClient = useQueryClient();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSchedule, setEditingSchedule] = useState<ScheduleItem | null>(
    null
  );

  const { data: apiSchedules } = useGetClassSchedules(
    { classId },
    { enabled: Boolean(classId) }
  );
  const { mutateAsync: postScheduleMutation } = usePostSchedule();
  const { mutateAsync: putScheduleMutation } = usePutSchedule();
  const { mutateAsync: deleteScheduleMutation } = useDeleteSchedule();

  const currentSchedules: ScheduleItem[] = useMemo(() => {
    if (!classId) return [];
    if (Array.isArray(apiSchedules)) {
      return apiSchedules.filter(
        item => !item.classId || String(item.classId) === String(classId)
      ) as ScheduleItem[];
    }
    return [];
  }, [apiSchedules, classId]);

  const handleOpenAddModal = () => {
    setEditingSchedule(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (item: ScheduleItem | ScheduleItemDto) => {
    setEditingSchedule(item as ScheduleItem);
    setIsModalOpen(true);
  };

  const handleSaveSchedule = async (savedItem: ScheduleItem) => {
    const itemWithClass = { ...savedItem, classId };
    if (editingSchedule) {
      queryClient.setQueryData<ScheduleItemDto[]>(
        ['getClassSchedulesApi', { classId }],
        (prev: ScheduleItemDto[] | undefined) =>
          prev?.map((item: ScheduleItemDto) =>
            item.id === savedItem.id ? (itemWithClass as ScheduleItemDto) : item
          ) ?? []
      );
      try {
        await putScheduleMutation({ ...savedItem, classId });
      } catch {
        // Backend mock hoặc local fallback
      }
      message.success('Cập nhật lịch học thành công!');
    } else {
      queryClient.setQueryData<ScheduleItemDto[]>(
        ['getClassSchedulesApi', { classId }],
        (prev: ScheduleItemDto[] | undefined) => [
          itemWithClass as ScheduleItemDto,
          ...(prev ?? []),
        ]
      );
      try {
        const { ...payload } = savedItem;
        await postScheduleMutation({ ...payload, classId });
      } catch {
        // Backend mock hoặc local fallback
      }
      message.success('Thêm lịch học mới thành công!');
    }

    setIsModalOpen(false);
    setEditingSchedule(null);
  };

  const handleDeleteSchedule = async (id: string) => {
    queryClient.setQueryData<ScheduleItemDto[]>(
      ['getClassSchedulesApi', { classId }],
      (prev: ScheduleItemDto[] | undefined) =>
        prev?.filter((item: ScheduleItemDto) => item.id !== id) ?? []
    );
    try {
      await deleteScheduleMutation({ id, classId });
    } catch {
      // Backend mock hoặc local fallback
    }
    message.success('Đã xóa buổi học khỏi lịch trình!');
  };

  return (
    <div className="flex flex-col gap-4">
      <AppCard
        className="h-full flex flex-col justify-between"
        titleCard={
          <div className="flex items-center justify-between">
            <span className="font-semibold text-slate-800">
              Lịch trình giảng dạy
            </span>
            <AppButton
              type="primary"
              size="small"
              icon={<PlusOutlined />}
              onClick={handleOpenAddModal}
            >
              Thêm buổi học
            </AppButton>
          </div>
        }
      >
        {currentSchedules.length > 0 ? (
          <div className="flex flex-col gap-3 max-h-[520px] overflow-y-auto pr-0.5">
            {currentSchedules.map((item: ScheduleItem) => (
              <div
                key={item.id}
                className="flex items-center gap-3.5 p-3 rounded-xl bg-slate-50 border border-slate-100 transition-all hover:bg-emerald-50/50 hover:border-emerald-200 hover:shadow-sm"
              >
                <div className="w-16 shrink-0 text-center py-1.5 px-1 bg-white rounded-lg border border-slate-200">
                  <span className="block text-[11px] font-semibold text-slate-500 uppercase">
                    {getWeekdayLabel(item.date)}
                  </span>
                  <span className="block mt-0.5 font-mono text-sm font-bold text-slate-800">
                    {dayjs(item.date).isValid()
                      ? dayjs(item.date).format('DD/MM')
                      : item.date}
                  </span>
                </div>

                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-slate-800 leading-snug mb-1.5 break-words">
                    {item.content}
                  </p>
                  <div className="flex items-center flex-wrap gap-3 text-xs text-slate-500">
                    <span className="flex items-center gap-1">
                      <ClockCircleOutlined />
                      {item.startTime} - {item.endTime}
                    </span>
                    {item.room && (
                      <span className="flex items-center gap-1 font-medium text-blue-600">
                        <EnvironmentOutlined />
                        {item.room}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  <AppButton
                    type="text"
                    size="small"
                    icon={<EditOutlined />}
                    aria-label={`Sửa ${item.content}`}
                    onClick={() => handleOpenEditModal(item)}
                  />
                  <Popconfirm
                    title="Xóa buổi học"
                    description="Bạn có chắc chắn muốn xóa buổi học này khỏi lịch trình không?"
                    okText="Xóa"
                    cancelText="Hủy"
                    okButtonProps={{ danger: true }}
                    onConfirm={() => handleDeleteSchedule(item.id)}
                  >
                    <AppButton
                      type="text"
                      danger
                      size="small"
                      icon={<DeleteOutlined />}
                      aria-label={`Xóa ${item.content}`}
                    />
                  </Popconfirm>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <Empty
            description="Chưa có lịch học nào"
            image={Empty.PRESENTED_IMAGE_SIMPLE}
            className="my-8"
          >
            <AppButton
              type="primary"
              icon={<PlusOutlined />}
              onClick={handleOpenAddModal}
            >
              Thêm buổi học đầu tiên
            </AppButton>
          </Empty>
        )}
      </AppCard>

      <ScheduleModal
        open={isModalOpen}
        editingSchedule={editingSchedule}
        defaultRoom={defaultRoom}
        onCancel={() => {
          setIsModalOpen(false);
          setEditingSchedule(null);
        }}
        onSave={handleSaveSchedule}
      />
    </div>
  );
};

export default ClassSchedule;
