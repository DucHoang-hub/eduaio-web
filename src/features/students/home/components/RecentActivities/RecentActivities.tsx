import {
  CloudSyncOutlined,
  EllipsisOutlined,
  ToolOutlined,
  UserAddOutlined,
} from '@ant-design/icons';

import AppCard from '@/components/AppCard/AppCard';

const activities = [
  {
    icon: <UserAddOutlined className="text-sm" />,
    iconClassName: 'bg-blue-100 text-blue-600',
    content: (
      <>
        Quản trị viên đã thêm{' '}
        <span className="font-semibold text-slate-900">Giáo viên mới</span>{' '}
        (Nguyễn Văn A).
      </>
    ),
    time: '10 phút trước',
  },
  {
    icon: <ToolOutlined className="text-sm" />,
    iconClassName: 'bg-blue-100 text-blue-600',
    content: 'Cấu hình hệ thống đã được cập nhật thành công.',
    time: '1 giờ trước',
  },
  {
    icon: <CloudSyncOutlined className="text-sm" />,
    iconClassName: 'bg-emerald-100 text-emerald-600',
    content: 'Sao lưu cơ sở dữ liệu hoàn tất.',
    time: 'Hôm qua, 23:00',
  },
];

const RecentActivities = () => {
  return (
    <AppCard className="h-full">
      <div className="flex h-full flex-col justify-between">
        <div>
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900">
              Hoạt động gần đây
            </h2>
            <button
              type="button"
              aria-label="Tùy chọn hoạt động"
              className="rounded p-1 text-slate-400 hover:bg-slate-50 hover:text-slate-600"
            >
              <EllipsisOutlined className="text-lg" />
            </button>
          </div>

          <div className="mt-5 flex flex-col gap-4">
            {activities.map(activity => (
              <div key={activity.time} className="flex items-start gap-3">
                <div
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${activity.iconClassName}`}
                >
                  {activity.icon}
                </div>
                <div>
                  <p className="text-xs text-slate-700">{activity.content}</p>
                  <span className="text-[11px] text-slate-400">
                    {activity.time}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <button
          type="button"
          className="mt-6 w-full rounded-xl border border-slate-200 py-2.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
        >
          Xem tất cả hoạt động
        </button>
      </div>
    </AppCard>
  );
};

export default RecentActivities;
