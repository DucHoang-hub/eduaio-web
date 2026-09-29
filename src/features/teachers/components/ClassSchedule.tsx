import {
  CheckOutlined,
  ClockCircleOutlined,
  DeleteOutlined,
  DownloadOutlined,
  EditOutlined,
  EnvironmentOutlined,
  MessageOutlined,
  PlusOutlined,
} from '@ant-design/icons';
import { Empty, message, Popconfirm } from 'antd';
import dayjs from 'dayjs';
import { type FC, useState } from 'react';

import AppButton from '@/components/AppButton/AppButton';
import AppCard from '@/components/AppCard/AppCard';

import ScheduleModal, { type ScheduleItem } from './ScheduleModal';

const INITIAL_SCHEDULES: ScheduleItem[] = [
  {
    id: 'schedule-1',
    date: '2026-10-15',
    startTime: '13:30',
    endTime: '15:00',
    content: 'Sinh hoạt lớp & Triển khai kế hoạch học tập đầu kỳ',
    room: 'Phòng 402',
  },
  {
    id: 'schedule-2',
    date: '2026-10-17',
    startTime: '08:00',
    endTime: '09:30',
    content: 'Chuyên đề Giải tích: Ứng dụng đạo hàm khảo sát hàm số',
    room: 'Phòng 402',
  },
  {
    id: 'schedule-3',
    date: '2026-10-20',
    startTime: '10:00',
    endTime: '11:30',
    content: 'Luyện tập Hình học không gian & Kiểm tra nhanh 15 phút',
    room: 'Phòng Lab 3',
  },
];

const getWeekdayLabel = (dateStr: string): string => {
  const d = dayjs(dateStr);
  if (!d.isValid()) return '';
  const weekdays = [
    'Chủ Nhật',
    'Thứ Hai',
    'Thứ Ba',
    'Thứ Tư',
    'Thứ Năm',
    'Thứ Sáu',
    'Thứ Bảy',
  ];
  return weekdays[d.day()] || '';
};

export type ClassScheduleProps = {
  defaultRoom?: string;
};

const ClassSchedule: FC<ClassScheduleProps> = ({ defaultRoom }) => {
  const [schedules, setSchedules] = useState<ScheduleItem[]>(INITIAL_SCHEDULES);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSchedule, setEditingSchedule] = useState<ScheduleItem | null>(
    null
  );

  const handleOpenAddModal = () => {
    setEditingSchedule(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (item: ScheduleItem) => {
    setEditingSchedule(item);
    setIsModalOpen(true);
  };

  const handleSaveSchedule = (savedItem: ScheduleItem) => {
    if (editingSchedule) {
      setSchedules(prev =>
        prev.map(item => (item.id === savedItem.id ? savedItem : item))
      );
      message.success('Cập nhật lịch học thành công!');
    } else {
      setSchedules(prev => [savedItem, ...prev]);
      message.success('Thêm lịch học mới thành công!');
    }

    setIsModalOpen(false);
    setEditingSchedule(null);
  };

  const handleDeleteSchedule = (id: string) => {
    setSchedules(prev => prev.filter(item => item.id !== id));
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
        {schedules.length > 0 ? (
          <div className="flex flex-col gap-3 max-h-[520px] overflow-y-auto pr-0.5">
            {schedules.map(item => (
              <div
                key={item.id}
                className="flex items-center gap-3.5 p-3 rounded-xl bg-slate-50 border border-slate-100 transition-all hover:bg-emerald-50/50 hover:border-emerald-200 hover:shadow-sm"
              >
                {/* Khối ngày học */}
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

                {/* Chi tiết nội dung bài học */}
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

                {/* 2 nút thao tác: Sửa và Xóa */}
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

        <div className="flex flex-wrap gap-2 pt-4 mt-4 border-t border-slate-100">
          <AppButton
            icon={<CheckOutlined />}
            size="small"
            onClick={() => message.info('Mở chức năng điểm danh')}
          >
            Điểm danh
          </AppButton>
          <AppButton
            icon={<MessageOutlined />}
            size="small"
            onClick={() => message.info('Mở chức năng gửi thông báo')}
          >
            Gửi thông báo
          </AppButton>
          <AppButton
            icon={<DownloadOutlined />}
            size="small"
            onClick={() => message.info('Bắt đầu xuất danh sách học sinh')}
          >
            Xuất danh sách
          </AppButton>
        </div>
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
