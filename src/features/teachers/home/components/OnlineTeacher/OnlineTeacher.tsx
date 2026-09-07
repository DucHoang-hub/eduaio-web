import { VideoCameraOutlined } from '@ant-design/icons';

import AppCard from '@/components/AppCard/AppCard';

const OnlineTeacher = () => {
  return (
    <AppCard hoverable className="h-full">
      <div className="flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-slate-800">
            Giáo viên trực tuyến
          </span>
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-100 text-blue-900">
            <VideoCameraOutlined className="text-base" />
          </div>
        </div>

        <div className="mt-4">
          <div className="flex items-center gap-2.5">
            <span className="text-3xl font-extrabold text-slate-900">142</span>
            <span className="inline-flex items-center rounded-full bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-500">
              Ổn định
            </span>
          </div>
          <p className="mt-2 text-xs text-slate-500">
            Đang có mặt trên nền tảng
          </p>
        </div>
      </div>
    </AppCard>
  );
};

export default OnlineTeacher;
