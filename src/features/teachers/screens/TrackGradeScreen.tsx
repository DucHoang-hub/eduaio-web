import {
  CheckCircleFilled,
  DownloadOutlined,
  FilterOutlined,
  PlusOutlined,
  UserOutlined,
} from '@ant-design/icons';
import { Progress, Select } from 'antd';

import AppButton from '@/components/AppButton/AppButton';
import AppCard from '@/components/AppCard/AppCard';
import AppPage from '@/components/AppPage/AppPage';
import AppTag from '@/components/AppTag/AppTag';

const scoreDistribution = [
  { label: '< 4.0', value: 8 },
  { label: '4-5.5', value: 22 },
  { label: '5.5-7', value: 48 },
  { label: '7-8.5', value: 72 },
  { label: '8.5-10', value: 42 },
];

const progressPoints = [
  { label: 'Tuần 1', value: 22 },
  { label: 'Tuần 4', value: 49 },
  { label: 'Giữa kỳ', value: 67 },
  { label: 'Tuần 12', value: 84 },
  { label: 'Cuối kỳ', value: 96 },
];

const supportStudents = [
  {
    initials: 'HN',
    name: 'Lê Hoàng Nam',
    id: 'MSV: 20216402',
    score: '3.5/10',
    note: 'Bài tập tổng số 1',
  },
  {
    initials: 'TT',
    name: 'Phạm Thu Thảo',
    id: 'MSV: 20216908',
    score: '4.2/10',
    note: 'Chuyên cần thấp',
  },
];

const TrackGradeScreen = () => {
  return (
    <AppPage titlePage="Theo dõi điểm & Phân tích" hiddenBackPage>
      <div className="mt-1 space-y-4">
        <div className="flex flex-col justify-between gap-3 lg:flex-row lg:items-end">
          <p className="text-sm text-slate-600">
            Lớp: CS102 - Cấu trúc dữ liệu &amp; Giải thuật (Học kỳ 1, 2024)
          </p>
          <div className="flex flex-wrap gap-2">
            <Select
              defaultValue="all"
              size="small"
              options={[{ value: 'all', label: 'Tất cả Bài kiểm tra' }]}
            />
            <AppButton type="primary" size="small" icon={<FilterOutlined />}>
              Lọc nâng cao
            </AppButton>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1.65fr)_minmax(220px,0.8fr)]">
          <AppCard
            titleCard={
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-sm font-semibold text-blue-950">
                    Phổ điểm cả lớp
                  </h2>
                  <p className="text-[10px] text-slate-500">
                    Dựa trên kết quả kiểm tra Giữa kỳ
                  </p>
                </div>
                <div className="flex gap-3 text-[10px] text-slate-600">
                  <span>
                    <i className="mr-1 inline-block h-1.5 w-1.5 rounded-full bg-blue-950" />
                    Trung bình (7.4)
                  </span>
                  <span>
                    <i className="mr-1 inline-block h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    Mục tiêu (8.0)
                  </span>
                </div>
              </div>
            }
          >
            <div className="flex h-36 items-end gap-3 border-b border-slate-200 px-2 pt-5 sm:gap-6">
              {scoreDistribution.map(item => (
                <div
                  key={item.label}
                  className="flex h-full flex-1 flex-col justify-end gap-2"
                >
                  <div className="flex h-full items-end justify-center">
                    <div
                      className="w-full max-w-12 rounded-t-md bg-blue-900/85"
                      style={{ height: `${item.value}%` }}
                    />
                  </div>
                  <span className="text-center text-[9px] text-slate-500">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </AppCard>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-1">
            <AppCard
              className="border-l-2! border-l-blue-900!"
              bodyStyle={{ padding: '14px 16px' }}
            >
              <p className="text-[10px] uppercase text-slate-500">
                Điểm trung bình lớp
              </p>
              <strong className="mt-1 block text-2xl text-blue-950">
                7.42
              </strong>
              <p className="mt-1 text-[10px] text-emerald-600">
                ↗ +0.5 so với kỳ trước
              </p>
            </AppCard>
            <AppCard
              className="border-l-2! border-l-red-500!"
              bodyStyle={{ padding: '14px 16px' }}
            >
              <p className="text-[10px] uppercase text-slate-500">
                Tỷ lệ không đạt
              </p>
              <strong className="mt-1 block text-2xl text-red-600">8.5%</strong>
              <p className="mt-1 text-[10px] text-red-600">
                ↘ Giảm 2% so với lần 4
              </p>
            </AppCard>
          </div>
        </div>

        <AppCard
          titleCard={
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-sm font-semibold text-blue-950">
                  Tiến độ cá nhân theo thời gian
                </h2>
                <p className="text-[10px] text-slate-500">
                  Theo dõi 5 sinh viên nhóm đầu và cuối
                </p>
              </div>
              <div className="flex items-center gap-2">
                <AppTag color="default" shape="round" size="small">
                  <UserOutlined className="mr-1" />
                  Nguyễn Văn An <span className="ml-1">×</span>
                </AppTag>
                <AppButton type="link" size="small" icon={<PlusOutlined />}>
                  Thêm SV
                </AppButton>
              </div>
            </div>
          }
        >
          <div className="relative h-36 border-b border-slate-200 bg-[linear-gradient(to_bottom,transparent_24%,#e2e8f0_25%,transparent_26%,transparent_49%,#e2e8f0_50%,transparent_51%,transparent_74%,#e2e8f0_75%,transparent_76%)]">
            <div className="absolute inset-x-0 top-1/2 h-px bg-blue-900/10" />
            <div className="absolute inset-x-0 bottom-0 flex justify-between px-1">
              {progressPoints.map(point => (
                <div
                  key={point.label}
                  className="relative flex h-32 w-1/5 items-end justify-center"
                >
                  <span
                    className="absolute bottom-2 h-2 w-2 rounded-full border border-blue-950 bg-white"
                    style={{ bottom: `${point.value * 0.72}%` }}
                  />
                  <span className="absolute -bottom-5 text-[9px] text-slate-600">
                    {point.label}
                  </span>
                </div>
              ))}
            </div>
            <div className="absolute bottom-4 left-0 right-0 h-0.5 rotate-[-4deg] bg-blue-900/20" />
          </div>
        </AppCard>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <AppCard
            titleCard={
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold text-blue-950">
                  Sinh viên cần hỗ trợ
                </h2>
                <AppTag color="red" size="small">
                  8 SV Cảnh báo
                </AppTag>
              </div>
            }
          >
            <div className="divide-y divide-slate-200">
              {supportStudents.map(student => (
                <div
                  key={student.name}
                  className="flex items-center gap-3 py-2 first:pt-0 last:pb-0"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-200 text-[10px] font-semibold text-slate-600">
                    {student.initials}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-medium text-slate-700">
                      {student.name}
                    </p>
                    <p className="text-[10px] text-slate-500">{student.id}</p>
                  </div>
                  <div className="text-right">
                    <strong className="text-xs text-red-600">
                      {student.score}
                    </strong>
                    <p className="text-[10px] text-slate-500">{student.note}</p>
                  </div>
                </div>
              ))}
            </div>
            <AppButton type="link" block className="mt-3 text-xs">
              Xem tất cả danh sách
            </AppButton>
          </AppCard>

          <AppCard
            titleCard={
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold text-blue-950">
                  Tiến độ chấm điểm
                </h2>
                <AppButton
                  type="text"
                  size="small"
                  icon={<DownloadOutlined />}
                  aria-label="Xuất báo cáo"
                />
              </div>
            }
          >
            <div className="space-y-4">
              <div>
                <div className="mb-1 flex justify-between text-[10px] text-slate-600">
                  <span>Kiểm tra Giữa kỳ (Lớp 01)</span>
                  <strong>120/120</strong>
                </div>
                <Progress
                  percent={100}
                  showInfo={false}
                  size="small"
                  strokeColor="#63cf9d"
                />
                <p className="text-[10px] text-emerald-600">
                  <CheckCircleFilled className="mr-1" />
                  Hoàn thành
                </p>
              </div>
              <div>
                <div className="mb-1 flex justify-between text-[10px] text-slate-600">
                  <span>Bài tập lớn #2 (Lớp 02)</span>
                  <strong>45/120</strong>
                </div>
                <Progress
                  percent={38}
                  showInfo={false}
                  size="small"
                  strokeColor="#173b68"
                />
                <p className="text-[10px] text-slate-500">
                  Hạn chót: Còn 2 ngày
                </p>
              </div>
            </div>
          </AppCard>
        </div>
      </div>
    </AppPage>
  );
};

export default TrackGradeScreen;
