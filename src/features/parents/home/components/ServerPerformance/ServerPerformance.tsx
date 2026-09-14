import { Select } from 'antd';

import AppCard from '@/components/AppCard/AppCard';

const chartBars = [
  'h-20 bg-blue-100',
  'h-32 bg-blue-100',
  'h-44 bg-[#0f2848]',
  'h-24 bg-blue-100',
  'h-28 bg-blue-100',
  'h-20 bg-blue-100',
  'h-40 bg-blue-100',
];

const ServerPerformance = () => {
  return (
    <AppCard className="h-full">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-bold text-slate-900">
          Hiệu suất máy chủ
        </h2>
        <Select
          defaultValue="week"
          size="small"
          className="w-28 text-xs"
          options={[{ value: 'week', label: 'Tuần này' }]}
        />
      </div>

      <div className="mt-6 rounded-xl border border-slate-100 p-4">
        <div className="relative flex h-52 items-end justify-between gap-4 px-2 pb-2">
          <div className="absolute inset-x-0 top-0 flex items-center">
            <span className="text-[10px] text-slate-400">100%</span>
            <div className="ml-2 w-full border-t border-dashed border-slate-200" />
          </div>
          <div className="absolute inset-x-0 top-1/2 flex items-center">
            <span className="text-[10px] text-slate-400">50%</span>
            <div className="ml-4 w-full border-t border-dashed border-slate-200" />
          </div>
          <div className="absolute inset-x-0 bottom-0 flex items-center">
            <span className="text-[10px] text-slate-400">0%</span>
            <div className="ml-6 w-full border-t border-slate-200" />
          </div>

          <div className="z-10 ml-8 flex w-full items-end justify-around">
            {chartBars.map((barClass, index) => (
              <div key={index} className={`w-12 rounded-t ${barClass}`} />
            ))}
          </div>
        </div>
      </div>
    </AppCard>
  );
};

export default ServerPerformance;
