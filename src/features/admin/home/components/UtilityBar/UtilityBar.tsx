import { type FC } from 'react';

import IconBackup from '../../assets/icon-backup.svg?react';
import IconBroadcast from '../../assets/icon-broadcast.svg?react';
import IconSync from '../../assets/icon-sync.svg?react';
import IconUtility from '../../assets/icon-utility.svg?react';
import HomeCard from '../HomeCard';

const UtilityBar: FC = () => {
  return (
    <HomeCard className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex items-center gap-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#D6E3FF]">
          <IconUtility />
        </div>
        <div>
          <p className="text-[14px] font-semibold leading-5 text-[#002045]">
            Phím tắt Tiện ích Quản trị viên
          </p>
          <p className="text-[13px] leading-[19.5px] text-[#545F72]">
            Thực hiện tác vụ khẩn cấp trên toàn hệ thống mạng lưới EduSync.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          className="inline-flex items-center gap-1 rounded-lg bg-[#F1F4F6] px-4 py-2 text-[14px] font-medium leading-5 text-[#181C1E] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]"
        >
          <IconBackup />
          Sao lưu dữ liệu tức thì
        </button>
        <button
          type="button"
          className="inline-flex items-center gap-1 rounded-lg bg-[#D5E0F7] px-4 py-2 text-[14px] font-medium leading-5 text-[#002045] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]"
        >
          <IconBroadcast />
          Gửi thông báo toàn trường
        </button>
        <button
          type="button"
          className="inline-flex items-center gap-1 rounded-lg bg-[#002045] px-4 py-2 text-[14px] font-semibold leading-5 text-white shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]"
        >
          <IconSync />
          Đồng bộ SIS/ERP
        </button>
      </div>
    </HomeCard>
  );
};

export default UtilityBar;
