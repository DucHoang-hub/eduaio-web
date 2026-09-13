import { type FC } from 'react';

import IconDb from '../../assets/icon-db.svg?react';
import HomeCard from '../HomeCard';
import ProgressBar from '../ProgressBar';

const metrics = [
  {
    label: 'Tải CPU Máy chủ (16 Cores)',
    value: '42%',
    percent: 42,
    color: '#002045',
    left: 'Nhiệt độ cụm: 48°C',
    right: 'Bình thường',
  },
  {
    label: 'Bộ nhớ RAM Cụm',
    value: '68% (10.8 / 16.0 GB)',
    percent: 68,
    color: '#002045',
    left: '5.2 GB khả dụng cho Cache Redis',
    right: '',
  },
  {
    label: 'Dung lượng ổ đĩa SSD NVMe',
    value: '54% (1.2 / 2.0 TB)',
    percent: 54,
    color: '#002045',
    left: 'Dung lượng video bài giảng: 680 GB',
    right: '',
  },
  {
    label: 'Hạn ngạch AI Token tháng',
    value: '62%',
    percent: 62,
    color: '#5CAF81',
    left: '15.5M / 25M Tokens đã tiêu thụ',
    right: '',
  },
];

const ServerHealth: FC = () => {
  return (
    <HomeCard>
      <div className="flex items-start justify-between gap-3 border-b border-[rgba(196,198,207,0.2)] pb-2">
        <div>
          <p className="text-[12px] font-semibold uppercase leading-4 tracking-[0.05em] text-[#545F72]">
            Hạ tầng & tài nguyên
          </p>
          <h2 className="mt-1 text-[20px] font-bold leading-7 text-[#002045]">
            Sức khỏe Máy chủ
          </h2>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-[rgba(131,216,166,0.4)] px-2 py-0.5">
          <span className="h-1.5 w-1.5 rounded-full bg-[#5CAF81]" />
          <span className="font-jetbrains text-[11px] font-bold leading-[16.5px] text-[#003F25]">
            Khỏe mạnh
          </span>
        </span>
      </div>

      <div className="mt-4 flex flex-col gap-4">
        {metrics.map(metric => (
          <div key={metric.label} className="flex flex-col gap-1">
            <div className="flex items-start justify-between gap-3">
              <p className="text-[13px] font-medium leading-[19.5px] text-[#181C1E]">
                {metric.label}
              </p>
              <p
                className="shrink-0 text-right font-jetbrains text-[13px] font-bold leading-[19.5px]"
                style={{ color: metric.color }}
              >
                {metric.value}
              </p>
            </div>
            <ProgressBar value={metric.percent} color={metric.color} />
            <div className="flex items-center justify-between text-[11px] leading-[16.5px] text-[#545F72]">
              <span>{metric.left}</span>
              {metric.right ? <span>{metric.right}</span> : null}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between rounded-lg border border-[rgba(196,198,207,0.2)] bg-[#F1F4F6] p-2">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#EBEEF0]">
            <IconDb />
          </div>
          <div>
            <p className="text-[13px] font-semibold leading-[19.5px] text-[#002045]">
              PostgreSQL Primary
            </p>
            <p className="text-[11px] font-medium leading-[16.5px] text-[#003F25]">
              Trạng thái: Khỏe mạnh
            </p>
          </div>
        </div>
        <div className="text-right">
          <p className="font-jetbrains text-[12px] font-bold leading-[18px] text-[#181C1E]">
            14ms
          </p>
          <p className="text-[10px] leading-[15px] text-[#545F72]">Latency</p>
        </div>
      </div>
    </HomeCard>
  );
};

export default ServerHealth;
