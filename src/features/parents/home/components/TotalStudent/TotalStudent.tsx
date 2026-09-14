import { ReadOutlined } from '@ant-design/icons';

import AppCard from '@/components/AppCard/AppCard';

const TotalStudent = () => {
  return (
    <AppCard hoverable className="h-full">
      <div className="flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-slate-800">
            Tổng học viên
          </span>
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-100 text-blue-900">
            <ReadOutlined className="text-base" />
          </div>
        </div>

        <div className="mt-4">
          <div className="flex items-center gap-2.5">
            <span className="text-3xl font-extrabold text-slate-900">
              12,480
            </span>
            <span className="inline-flex items-center rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-600">
              ↑ +5.2%
            </span>
          </div>
          <p className="mt-2 text-xs text-slate-500">
            Đăng ký mới trong tuần này
          </p>
        </div>
      </div>
    </AppCard>
  );
};

export default TotalStudent;
