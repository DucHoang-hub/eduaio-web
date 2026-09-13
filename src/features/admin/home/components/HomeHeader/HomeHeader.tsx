import { type FC } from 'react';

import IconAlertConfig from '../../assets/icon-alert-config.svg?react';
import IconCommand from '../../assets/icon-command.svg?react';
import IconDownload from '../../assets/icon-download.svg?react';

const HomeHeader: FC = () => {
  return (
    <div className="flex flex-col gap-4 border-b border-[rgba(196,198,207,0.2)] pb-4 lg:flex-row lg:items-end lg:justify-between">
      <div className="flex flex-col gap-1">
        <div className="flex flex-wrap items-center gap-1">
          <IconCommand className="shrink-0" />
          <span className="text-[12px] font-semibold uppercase leading-4 tracking-[0.05em] text-[#545F72]">
            Trung tâm chỉ huy hệ thống
          </span>
          <span className="px-1 text-[12px] font-semibold uppercase leading-4 tracking-[0.05em] text-[#C4C6CF]">
            •
          </span>
          <span className="font-jetbrains text-[12px] font-medium uppercase leading-4 tracking-[0.05em] text-[#43474E]">
            Học kỳ 1 (2024 - 2025)
          </span>
          <span className="ml-1 inline-flex items-center gap-1 rounded-full bg-[rgba(131,216,166,0.4)] px-2 py-0.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#5CAF81]" />
            <span className="text-[11px] font-bold uppercase leading-4 tracking-[0.0545em] text-[#003F25]">
              Hệ thống hoạt động bình thường (99.98% SLA)
            </span>
          </span>
        </div>

        <h1 className="text-[36px] font-bold leading-[44px] tracking-[-0.025em] text-[#002045]">
          Tổng quan hệ thống
        </h1>
        <p className="max-w-[640px] text-[16px] font-normal leading-[26px] text-[#545F72]">
          Theo dõi toàn diện nhịp đập học thuật, hiệu năng mô hình Trợ giảng AI,
          tình trạng người dùng trực tuyến và cảnh báo bảo mật thời gian thực.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          className="inline-flex h-9 items-center gap-2 rounded-lg border border-[rgba(196,198,207,0.3)] bg-white px-4 text-[14px] font-medium leading-5 text-[#181C1E] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]"
        >
          <IconDownload />
          Tải báo cáo nhanh (PDF)
        </button>
        <button
          type="button"
          className="inline-flex h-9 items-center gap-2 rounded-lg bg-[#002045] px-4 text-[14px] font-semibold leading-5 text-white shadow-[0px_2px_4px_-2px_rgba(0,0,0,0.1),0px_4px_6px_-1px_rgba(0,0,0,0.1)]"
        >
          <IconAlertConfig />
          Cấu hình cảnh báo hệ thống
        </button>
      </div>
    </div>
  );
};

export default HomeHeader;
