import { HddOutlined } from '@ant-design/icons';

import AppCard from '@/components/AppCard/AppCard';

const SystemHealth = () => {
  return (
    <AppCard hoverable className="h-full">
      <div className="flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-slate-800">
            Sức khỏe hệ thống
          </span>
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-100 text-emerald-800">
            <HddOutlined className="text-base" />
          </div>
        </div>

        <div className="mt-4">
          <div className="flex items-center gap-2.5">
            <span className="text-3xl font-extrabold text-slate-900">
              99.9%
            </span>
            <span className="inline-flex items-center rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-600">
              Bình thường
            </span>
          </div>
          <p className="mt-2 text-xs text-slate-500">
            Uptime máy chủ 30 ngày qua
          </p>
        </div>
      </div>
    </AppCard>
  );
};

export default SystemHealth;
