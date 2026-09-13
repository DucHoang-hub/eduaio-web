import { type FC } from 'react';

import IconRecommend from '../../assets/icon-recommend.svg?react';
import HomeCard from '../HomeCard';

const STUDENT_BARS = [0.233, 0.833, 0.5, 0.9, 0.633, 0.967, 0.3];
const TEACHER_BARS = [0.1, 0.367, 0.2, 0.433, 0.267, 0.3, 0.1];
const LABELS = [
  '06:00',
  '09:00\n(Sáng)',
  '12:00',
  '15:00\n(Chiều)',
  '18:00',
  '21:00 (Đỉnh\ntối)',
  '24:00',
];

const CHART_LEFT = 48;
const CHART_RIGHT = 555;
const CHART_BOTTOM = 198;
const CHART_TOP = 23;
const CHART_HEIGHT = CHART_BOTTOM - CHART_TOP;
const SLOT = (CHART_RIGHT - CHART_LEFT) / 6;

const HourlyChart: FC = () => {
  const xAt = (index: number) => CHART_LEFT + SLOT * index;
  const yAt = (ratio: number) => CHART_BOTTOM - ratio * CHART_HEIGHT;

  const linePoints = [
    [xAt(0), yAt(0.52)],
    [xAt(1), yAt(0.72)],
    [xAt(2), yAt(0.48)],
    [xAt(3), yAt(0.98)],
    [xAt(4), yAt(0.58)],
    [xAt(5), yAt(1.05)],
    [xAt(6), yAt(0.28)],
  ];

  const linePath = linePoints
    .map(([x, y], index) => `${index === 0 ? 'M' : 'L'} ${x} ${y}`)
    .join(' ');
  const areaPath = `${linePath} L ${xAt(6)} ${CHART_BOTTOM} L ${xAt(0)} ${CHART_BOTTOM} Z`;

  return (
    <HomeCard className="flex flex-col">
      <div className="flex flex-col gap-4 border-b border-[rgba(196,198,207,0.2)] pb-4 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <p className="text-[12px] font-semibold uppercase leading-4 tracking-[0.05em] text-[#545F72]">
            Biểu đồ nhịp độ trong ngày
          </p>
          <h2 className="mt-1 text-[20px] font-bold leading-7 text-[#002045]">
            Tương tác học tập & Yêu cầu Trợ giảng AI theo giờ
          </h2>
        </div>
        <div className="flex flex-col gap-4">
          <LegendSwatch color="#002045" rounded="rounded">
            Sinh viên hỏi bài
          </LegendSwatch>
          <LegendSwatch color="#545F72" rounded="rounded">
            Giảng viên chấm bài & tài liệu
          </LegendSwatch>
          <LegendSwatch color="#5CAF81" rounded="rounded-full">
            AI Tutor xử lý
          </LegendSwatch>
        </div>
      </div>

      <div className="mt-4">
        <svg viewBox="0 0 571 256" className="h-64 w-full" role="img">
          <title>Biểu đồ tương tác học tập theo giờ</title>
          <defs>
            <linearGradient id="aiFill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="rgba(92,175,129,0.3)" />
              <stop offset="100%" stopColor="rgba(92,175,129,0)" />
            </linearGradient>
          </defs>
          {[
            { y: 23, label: '8k' },
            { y: 81, label: '5k' },
            { y: 140, label: '2.5k' },
            { y: 198, label: '0' },
          ].map(row => (
            <g key={row.label}>
              <line
                x1="32"
                x2="555"
                y1={row.y}
                y2={row.y}
                stroke={row.label === '0' ? '#E0E3E5' : '#EBEEF0'}
                strokeDasharray={row.label === '0' ? undefined : '4 4'}
                strokeWidth="1"
              />
              <text
                x="26"
                y={row.y + 4}
                textAnchor="end"
                fill="#74777F"
                fontFamily="JetBrains Mono, monospace"
                fontSize="12.8"
                fontWeight="400"
              >
                {row.label}
              </text>
            </g>
          ))}

          <path d={areaPath} fill="url(#aiFill)" />
          <path d={linePath} fill="none" stroke="#5CAF81" strokeWidth="2.9" />

          {STUDENT_BARS.map((ratio, index) => {
            const height = ratio * CHART_HEIGHT;
            const x = xAt(index) + 3;
            return (
              <rect
                key={`s-${index}`}
                x={x}
                y={CHART_BOTTOM - height}
                width="14.28"
                height={height}
                fill="#002045"
              />
            );
          })}
          {TEACHER_BARS.map((ratio, index) => {
            const height = ratio * CHART_HEIGHT;
            const x = xAt(index) + 20;
            return (
              <rect
                key={`t-${index}`}
                x={x}
                y={CHART_BOTTOM - height}
                width="9.52"
                height={height}
                fill="#545F72"
              />
            );
          })}

          {[3, 5].map(index => (
            <circle
              key={`dot-${index}`}
              cx={linePoints[index][0]}
              cy={linePoints[index][1]}
              r="4.2"
              fill="#FFFFFF"
              stroke="#5CAF81"
              strokeWidth="2.4"
            />
          ))}
        </svg>

        <div className="mt-1 grid grid-cols-7 text-center font-jetbrains text-[12px] font-medium leading-[18px] text-[#545F72]">
          {LABELS.map(label => (
            <span key={label} className="whitespace-pre-line">
              {label}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-3 rounded-lg border border-[rgba(196,198,207,0.2)] bg-[rgba(241,244,246,0.7)] p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-2">
          <IconRecommend className="mt-0.5 shrink-0" />
          <p className="text-[14px] leading-5 text-[#181C1E]">
            <span className="font-bold">Khuyến cáo:</span>{' '}
            <span className="font-normal">
              Giờ cao điểm tối nay dự kiến tăng{' '}
            </span>
            <span className="font-bold">+15%</span>
            <span className="font-normal">
              {' '}
              do kỳ kiểm tra giữa kỳ môn Giải tích và Cấu trúc dữ liệu.
            </span>
          </p>
        </div>
        <p className="shrink-0 font-jetbrains text-[12px] font-semibold leading-[18px] text-[#003F25] sm:text-right">
          Hệ thống tự co giãn (Autoscale sẵn sàng)
        </p>
      </div>
    </HomeCard>
  );
};

const LegendSwatch = ({
  color,
  rounded,
  children,
}: {
  color: string;
  rounded: string;
  children: string;
}) => (
  <div className="flex items-center gap-1.5">
    <span className={`h-3 w-3 ${rounded}`} style={{ backgroundColor: color }} />
    <span className="text-[13px] font-medium leading-[19.5px] text-[#545F72]">
      {children}
    </span>
  </div>
);

export default HourlyChart;
