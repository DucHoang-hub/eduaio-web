import './ClassScreen.css';

import {
  CheckOutlined,
  DeleteOutlined,
  DownloadOutlined,
  EditOutlined,
  MessageOutlined,
  PlusOutlined,
} from '@ant-design/icons';
import { Empty, message, Select } from 'antd';
import { useNavigate } from 'react-router';

import AppButton from '@/components/AppButton/AppButton';
import AppCard from '@/components/AppCard/AppCard';
import AppPage from '@/components/AppPage/AppPage';
import { MODE_SCREEN } from '@/constants/app.constants';
import ClassInfo from '@/features/teachers/components/ClassInfo';
import { TeacherPaths } from '@/features/teachers/constants';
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
  const navigate = useNavigate();
  const { classes, selectedClassId, selectClass } = useTeacherClassStore();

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

  if (!currentClass) {
    return (
      <AppPage titlePage="Thông tin lớp học">
        <div className="flex flex-col items-center justify-center py-16">
          <Empty
            description="Chưa có dữ liệu lớp học nào được chọn"
            className="my-4"
          >
            <AppButton
              type="primary"
              icon={<PlusOutlined />}
              onClick={() => navigate(TeacherPaths.CREATE_CLASS)}
            >
              Thêm lớp học mới
            </AppButton>
          </Empty>
        </div>
      </AppPage>
    );
  }

  const classOptions = classes.map(cls => ({
    value: cls.id,
    label: `${cls.className} (${cls.classCode})`,
  }));

  const headerActions = (
    <div className="flex items-center gap-2">
      {classes.length > 1 && (
        <Select
          value={currentClass.id}
          options={classOptions}
          onChange={val => selectClass(val)}
          className="min-w-56"
        />
      )}
      <AppButton
        type="primary"
        icon={<PlusOutlined />}
        onClick={() => navigate(TeacherPaths.CREATE_CLASS)}
      >
        Thêm lớp học
      </AppButton>
    </div>
  );

  return (
    <AppPage titlePage="Thông tin lớp học" actions={headerActions}>
      <div className="class-screen-container">
        {/* Top: Class Info & Upcoming Schedule */}
        <div className="class-screen-top-grid">
          <ClassInfo
            modeScreen={MODE_SCREEN.DETAIL}
            initForm={currentClass}
            titleCard="Thông tin lớp học"
          />

          <AppCard
            className="class-screen-schedule-card"
            titleCard={
              <div className="flex items-center justify-between">
                <span>Lịch trình kế tiếp</span>
                <AppButton
                  type="primary"
                  size="small"
                  icon={<PlusOutlined />}
                  onClick={handleAddSchedule}
                >
                  Thêm
                </AppButton>
              </div>
            }
          >
            <div className="space-y-2.5">
              {schedule.map(item => (
                <div key={item.id} className="class-screen-schedule-item">
                  <div className="w-14 shrink-0 text-center">
                    <p className="text-[10px] font-semibold text-slate-500 uppercase">
                      {item.day}
                    </p>
                    <p className="mt-0.5 font-mono text-xs font-bold text-slate-700">
                      {item.date}
                    </p>
                  </div>
                  <div className="min-w-0 flex-1 border-l border-slate-200 pl-3">
                    <p className="truncate text-xs font-semibold text-slate-800">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-500">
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

            <div className="class-screen-schedule-actions">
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
        </div>

        {/* Bottom: Student Management Table */}
        <div className="mt-2">
          <StudentListScreen
            autoLoad
            showAttendance
            hideTitle
            embedded
            hiddenSearchFields={['class']}
          />
        </div>
      </div>
    </AppPage>
  );
};

export default ClassScreen;
