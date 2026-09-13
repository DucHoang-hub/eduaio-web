import { type FC, type ReactNode } from 'react';

import IconActivityAdmin from '../../assets/icon-activity-admin.svg?react';
import IconActivityAi from '../../assets/icon-activity-ai.svg?react';
import IconActivityAlert from '../../assets/icon-activity-alert.svg?react';
import IconActivityTeacher from '../../assets/icon-activity-teacher.svg?react';
import IconChevron from '../../assets/icon-chevron.svg?react';
import IconMore from '../../assets/icon-more.svg?react';
import HomeCard from '../HomeCard';

const activities = [
  {
    time: '11:24',
    title: 'TS. Nguyễn Văn An',
    description: 'Cập nhật điểm giữa kỳ môn CS101 cho Lớp IT01-K22.',
    icon: <IconActivityTeacher />,
    iconClassName: 'bg-[rgba(131,216,166,0.4)]',
    timeClassName: 'text-[#545F72]',
    titleClassName: 'text-[#002045]',
  },
  {
    time: '11:15',
    title: 'Trợ giảng AI EduSync',
    description: 'Tự động giải đáp thuật toán Dijkstra cho SV Lê Thị Mai Linh.',
    icon: <IconActivityAi />,
    iconClassName: 'bg-[rgba(213,224,247,0.6)]',
    timeClassName: 'text-[#545F72]',
    titleClassName: 'text-[#002045]',
  },
  {
    time: '11:02',
    title: 'Cảnh báo đăng nhập sai 5 lần',
    description:
      'IP 203.113.152.18 đã bị tường lửa khóa tự động trong 15 phút.',
    icon: <IconActivityAlert />,
    iconClassName: 'bg-[#FFDAD6]',
    timeClassName: 'text-[#BA1A1A]',
    titleClassName: 'text-[#BA1A1A]',
  },
  {
    time: '10:48',
    title: 'Quản trị viên (admin_sys)',
    description: 'Cập nhật ma trận phân quyền cho nhóm Giảng viên học phần.',
    icon: <IconActivityAdmin />,
    iconClassName: 'bg-[#E5E9EB]',
    timeClassName: 'text-[#545F72]',
    titleClassName: 'text-[#002045]',
  },
];

const RecentActivities: FC = () => {
  return (
    <HomeCard className="flex h-full flex-col">
      <div className="flex items-start justify-between border-b border-[rgba(196,198,207,0.2)] pb-2">
        <div>
          <p className="text-[12px] font-semibold uppercase leading-4 tracking-[0.05em] text-[#545F72]">
            Nhật ký trực tiếp
          </p>
          <h2 className="mt-1 text-[20px] font-bold leading-7 text-[#002045]">
            Hoạt động & Sự kiện gần đây
          </h2>
        </div>
        <button type="button" aria-label="Tùy chọn nhật ký" className="p-1">
          <IconMore />
        </button>
      </div>

      <div className="mt-4 flex flex-1 flex-col gap-4">
        {activities.map((activity, index) => (
          <TimelineItem
            key={activity.time}
            {...activity}
            showLine={index < activities.length - 1}
          />
        ))}
      </div>

      <div className="mt-4 flex justify-end border-t border-[rgba(196,198,207,0.2)] pt-5">
        <button
          type="button"
          className="inline-flex items-center gap-1 text-[14px] font-semibold leading-5 text-[#002045]"
        >
          Xem tất cả nhật ký hoạt động
          <IconChevron />
        </button>
      </div>
    </HomeCard>
  );
};

type TimelineItemProps = {
  time: string;
  title: string;
  description: string;
  icon: ReactNode;
  iconClassName: string;
  timeClassName: string;
  titleClassName: string;
  showLine: boolean;
};

const TimelineItem: FC<TimelineItemProps> = ({
  time,
  title,
  description,
  icon,
  iconClassName,
  timeClassName,
  titleClassName,
  showLine,
}) => {
  return (
    <div className="flex items-stretch gap-2">
      <div className="flex w-6 flex-col items-center">
        <div
          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${iconClassName}`}
        >
          {icon}
        </div>
        {showLine ? <div className="mt-0.5 w-0.5 flex-1 bg-[#EBEEF0]" /> : null}
      </div>
      <div className="min-w-0 flex-1 pb-1">
        <div className="flex flex-wrap items-center gap-1">
          <span
            className={`font-jetbrains text-[11px] font-semibold leading-[16.5px] ${timeClassName}`}
          >
            {time}
          </span>
          <span
            className={`text-[13px] font-semibold leading-[19.5px] ${titleClassName}`}
          >
            {title}
          </span>
        </div>
        <p className="mt-1 text-[13px] font-medium leading-[19.5px] text-[#545F72]">
          {description}
        </p>
      </div>
    </div>
  );
};

export default RecentActivities;
