import { type FC, type ReactNode } from 'react';

import IconAi from '../../assets/icon-ai.svg?react';
import IconBolt from '../../assets/icon-bolt.svg?react';
import IconPeak from '../../assets/icon-peak.svg?react';
import IconShield from '../../assets/icon-shield.svg?react';
import IconTrendUp from '../../assets/icon-trend-up.svg?react';
import IconUsers from '../../assets/icon-users.svg?react';
import HomeCard from '../HomeCard';
import ProgressBar from '../ProgressBar';

const KpiLabel = ({ children }: { children: ReactNode }) => (
  <p className="text-[12px] font-semibold uppercase leading-4 tracking-[0.05em] text-[#545F72]">
    {children}
  </p>
);

const KpiValue = ({
  children,
  className = 'text-[#002045]',
}: {
  children: ReactNode;
  className?: string;
}) => (
  <p
    className={`mt-1 text-[36px] font-bold leading-[44px] tracking-[-0.025em] ${className}`}
  >
    {children}
  </p>
);

const IconWrap = ({
  className,
  children,
}: {
  className: string;
  children: ReactNode;
}) => (
  <div
    className={`flex h-10 w-8 shrink-0 items-center justify-center rounded-lg ${className}`}
  >
    {children}
  </div>
);

const KpiCards: FC = () => {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
      <HomeCard className="flex flex-col justify-between">
        <div className="flex items-start justify-between">
          <div>
            <KpiLabel>
              Tổng người dùng
              <br />
              hoạt động
            </KpiLabel>
            <KpiValue>14,820</KpiValue>
          </div>
          <IconWrap className="w-7 bg-[#D6E3FF]">
            <IconUsers />
          </IconWrap>
        </div>
        <div className="mt-4 border-t border-[rgba(196,198,207,0.2)] pt-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1">
              <IconTrendUp />
              <span className="font-jetbrains text-[13px] font-semibold leading-[19.5px] text-[#5CAF81]">
                +8.4% tháng này
              </span>
            </div>
            <span className="text-[12px] leading-[18px] text-[#545F72]">
              Đồng bộ tức thì
            </span>
          </div>
          <div className="mt-0.5 flex items-center justify-between text-[11px] font-medium leading-[16.5px] text-[#545F72]">
            <span>12,450 SV</span>
            <span>•</span>
            <span>342 GV</span>
            <span>•</span>
            <span>2,028 PH</span>
          </div>
        </div>
      </HomeCard>

      <HomeCard className="flex flex-col justify-between">
        <div className="flex items-start justify-between">
          <div>
            <KpiLabel>
              Phiên trợ giảng AI
              <br />
              hôm nay
            </KpiLabel>
            <KpiValue>28,450</KpiValue>
          </div>
          <IconWrap className="w-[29px] bg-[rgba(131,216,166,0.3)]">
            <IconAi />
          </IconWrap>
        </div>
        <div className="mt-4 border-t border-[rgba(196,198,207,0.2)] pt-2">
          <div className="mb-2 flex items-center justify-between">
            <div className="flex items-center gap-1">
              <IconBolt />
              <span className="font-jetbrains text-[13px] font-semibold leading-[19.5px] text-[#003F25]">
                +18.2% câu hỏi
              </span>
            </div>
            <span className="font-jetbrains text-[12px] leading-[18px] text-[#545F72]">
              Độ trễ: 1.2s
            </span>
          </div>
          <ProgressBar value={72} color="#5CAF81" className="h-1.5" />
        </div>
      </HomeCard>

      <HomeCard className="flex flex-col justify-between">
        <div className="flex items-start justify-between">
          <div>
            <KpiLabel>
              Lượng truy cập
              <br />
              đồng thời (Peak)
            </KpiLabel>
            <KpiValue>3,840</KpiValue>
          </div>
          <IconWrap className="w-6 bg-[rgba(213,224,247,0.6)]">
            <IconPeak />
          </IconWrap>
        </div>
        <div className="mt-4 border-t border-[rgba(196,198,207,0.2)] pt-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-[#83D8A6]" />
              <span className="font-jetbrains text-[13px] font-semibold leading-[19.5px] text-[#002045]">
                1,895 trực tuyến
              </span>
            </div>
            <span className="text-[12px] leading-[18px] text-[#545F72]">
              Tải ổn định
            </span>
          </div>
          <p className="mt-1 text-[11px] leading-[16.5px] text-[#545F72]">
            Đỉnh cao điểm rơi vào 14:35 hàng ngày
          </p>
        </div>
      </HomeCard>

      <HomeCard className="flex flex-col justify-between">
        <div className="flex items-start justify-between">
          <div>
            <KpiLabel>
              Tỷ lệ an toàn &
              <br />
              bảo mật
            </KpiLabel>
            <KpiValue className="text-[#003F25]">99.9%</KpiValue>
          </div>
          <IconWrap className="w-8 bg-[rgba(159,245,193,0.4)]">
            <IconShield />
          </IconWrap>
        </div>
        <div className="mt-4 border-t border-[rgba(196,198,207,0.2)] pt-2">
          <div className="flex items-center justify-between">
            <span className="font-jetbrains text-[12px] font-semibold leading-[18px] text-[#003F25]">
              0 lỗ hổng nghiêm trọng
            </span>
            <span className="rounded bg-[rgba(255,218,214,0.4)] px-1.5 py-0.5 text-[11px] font-medium leading-[16.5px] text-[#BA1A1A]">
              14 TK khóa
            </span>
          </div>
          <p className="mt-1 text-[11px] leading-[16.5px] text-[#545F72]">
            Tuân thủ ISO 27001 Giáo dục
          </p>
        </div>
      </HomeCard>
    </div>
  );
};

export default KpiCards;
