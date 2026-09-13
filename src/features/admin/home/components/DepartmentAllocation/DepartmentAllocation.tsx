import { type FC } from 'react';

import IconChevron from '../../assets/icon-chevron.svg?react';
import HomeCard from '../HomeCard';
import ProgressBar from '../ProgressBar';

const departments = [
  {
    name: 'Viện Công nghệ Thông tin & Truyền thông',
    percent: 34,
    people: '5,038 người',
  },
  {
    name: 'Kinh tế & Quản trị Kinh doanh',
    percent: 25,
    people: '3,705 người',
  },
  {
    name: 'Khoa Ngoại ngữ Ứng dụng',
    percent: 19,
    people: '2,815 người',
  },
  {
    name: 'Kỹ thuật Điện tử - Viễn thông',
    percent: 14,
    people: '2,074 người',
  },
];

const DepartmentAllocation: FC = () => {
  return (
    <HomeCard>
      <div className="flex items-start justify-between gap-4 border-b border-[rgba(196,198,207,0.2)] pb-2">
        <div>
          <p className="text-[12px] font-semibold uppercase leading-4 tracking-[0.05em] text-[#545F72]">
            Phạm vi học thuật
          </p>
          <h2 className="mt-1 text-[20px] font-bold leading-7 text-[#002045]">
            Phân bổ người dùng & Tài nguyên theo Khoa / Viện
          </h2>
        </div>
        <button
          type="button"
          className="inline-flex shrink-0 items-center gap-0.5 text-[14px] font-semibold leading-5 text-[#002045]"
        >
          Chi tiết phân khoa
          <IconChevron />
        </button>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
        {departments.map(dept => (
          <div key={dept.name} className="flex flex-col gap-1">
            <div className="flex items-start justify-between gap-3">
              <p className="text-[13px] font-semibold leading-[19.5px] text-[#181C1E]">
                {dept.name}
              </p>
              <p className="shrink-0 text-right font-jetbrains text-[13px] font-bold leading-[19.5px] text-[#002045]">
                {dept.percent}%{' '}
                <span className="font-medium text-[#545F72]">
                  ({dept.people})
                </span>
              </p>
            </div>
            <ProgressBar value={dept.percent} />
          </div>
        ))}
        <div className="flex flex-col gap-1 sm:col-span-2">
          <div className="flex items-start justify-between gap-3">
            <p className="text-[13px] font-semibold leading-[19.5px] text-[#181C1E]">
              Khoa Khoa học Cơ bản & Toán
            </p>
            <p className="shrink-0 text-right font-jetbrains text-[13px] font-bold leading-[19.5px] text-[#002045]">
              8%{' '}
              <span className="font-medium text-[#545F72]">(1,188 người)</span>
            </p>
          </div>
          <ProgressBar value={8} />
        </div>
      </div>
    </HomeCard>
  );
};

export default DepartmentAllocation;
