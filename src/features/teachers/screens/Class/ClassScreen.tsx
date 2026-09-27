import {
  CalendarOutlined,
  CheckOutlined,
  DeleteOutlined,
  DownloadOutlined,
  EditOutlined,
  MessageOutlined,
  PlusOutlined,
} from '@ant-design/icons';
import { message } from 'antd';

import AppButton from '@/components/AppButton/AppButton';
import AppCard from '@/components/AppCard/AppCard';
import AppPage from '@/components/AppPage/AppPage';
import { formatSemester } from '@/features/teachers/helpers';
import { useTeacherClassStore } from '@/features/teachers/stores/teacherClass.store';

import StudentListScreen from './StudentListScreen';

type ScheduleItem = {
  id: string;
  day: string;
  date: string;
  title: string;
  room: string;
  startTime: string;
  endTime: string;
};

const schedule: ScheduleItem[] = [
  {
    id: 'schedule-1',
    day: 'HÔM NAY',
    date: '13:30',
    title: 'Sinh hoạt lớp & Phụ huynh',
    room: 'Phòng 402',
    startTime: '13:30',
    endTime: '15:00',
  },
  {
    id: 'schedule-2',
    day: 'THỨ 6',
    date: '08:00',
    title: 'Luyện đề Giải tích chuyên đề',
    room: 'Phòng 402',
    startTime: '08:00',
    endTime: '09:30',
  },
];

const ClassScreen = () => {
  const { classes, selectedClassId } = useTeacherClassStore();
  const currentClass =
    classes.find(c => c.id === selectedClassId) || classes[0];

  const handleAddSchedule = () => {
    message.info('Đã sẵn sàng mở form thêm lịch học');
  };

  const handleEditSchedule = (item: ScheduleItem) => {
    message.info(`Đã chọn chỉnh sửa: ${item.title}`);
  };

  const handleDeleteSchedule = (item: ScheduleItem) => {
    message.info(`Đã chọn xóa: ${item.title}`);
  };

  return (
    <AppPage titlePage="Thông tin lớp học">
      <div className="mt-5 space-y-5">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="flex flex-col justify-between gap-4 rounded-xl bg-[#17375e] p-5 lg:min-h-52">
            <div>
              <h2 className="text-xl font-bold text-white">
                {currentClass
                  ? currentClass.className
                  : 'Toán Giải tích - 12A1'}
              </h2>
              <p className="mt-1 text-sm text-blue-100">
                {currentClass
                  ? `${currentClass.classCode} · ${formatSemester(currentClass.semester) || 'Học kỳ 2'} · Năm học ${currentClass.academicYear || '2023-2024'} · ${currentClass.room || 'Phòng 402'}`
                  : 'Lớp 12A1 · Học kỳ 2 · Năm học 2023-2024'}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <AppButton icon={<CheckOutlined />}>Điểm danh</AppButton>
              <AppButton icon={<MessageOutlined />}>Gửi thông báo</AppButton>
              <AppButton icon={<DownloadOutlined />}>Xuất danh sách</AppButton>
            </div>
          </div>
          <AppCard
            titleCard={
              <div className="flex items-center justify-between">
                <h3 className="flex items-center gap-2 text-sm font-semibold text-slate-800">
                  <CalendarOutlined className="text-blue-700" />
                  Lịch trình kế tiếp
                </h3>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-slate-500">Học kỳ 2</span>
                  <AppButton
                    type="primary"
                    size="small"
                    icon={<PlusOutlined />}
                    onClick={handleAddSchedule}
                  >
                    Thêm
                  </AppButton>
                </div>
              </div>
            }
          >
            <div className="space-y-2">
              {schedule.map(item => (
                <div
                  key={item.id}
                  className="flex items-center gap-3 rounded-md bg-slate-50 p-2.5"
                >
                  <div className="w-12 shrink-0 text-center">
                    <p className="text-[9px] font-semibold text-slate-500">
                      {item.day}
                    </p>
                    <p className="mt-0.5 font-mono text-[11px] font-semibold text-slate-700">
                      {item.date}
                    </p>
                  </div>
                  <div className="min-w-0 flex-1 border-l border-slate-200 pl-3">
                    <p className="truncate text-xs font-semibold text-slate-700">
                      {item.title}
                    </p>
                    <p className="mt-1 text-[10px] text-slate-500">
                      {item.room} · {item.startTime} - {item.endTime}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-1">
                    <AppButton
                      type="text"
                      size="small"
                      icon={<EditOutlined />}
                      aria-label={`Sửa ${item.title}`}
                      onClick={() => handleEditSchedule(item)}
                    />
                    <AppButton
                      type="text"
                      danger
                      size="small"
                      icon={<DeleteOutlined />}
                      aria-label={`Xóa ${item.title}`}
                      onClick={() => handleDeleteSchedule(item)}
                    />
                  </div>
                </div>
              ))}
            </div>
          </AppCard>
        </div>

        <StudentListScreen
          autoLoad
          showAttendance
          hideTitle
          hiddenSearchFields={['class']}
        />
      </div>
    </AppPage>
  );
};

export default ClassScreen;
