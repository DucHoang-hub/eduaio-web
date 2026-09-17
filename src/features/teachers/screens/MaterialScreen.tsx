import {
  ArrowRightOutlined,
  CheckCircleFilled,
  ClockCircleOutlined,
  EditOutlined,
  ExclamationCircleFilled,
  FileDoneOutlined,
  FileTextOutlined,
  FilterOutlined,
  PlusOutlined,
  UploadOutlined,
} from '@ant-design/icons';
import { Progress, Select } from 'antd';

import AppButton from '@/components/AppButton/AppButton';
import AppCard from '@/components/AppCard/AppCard';
import AppPage from '@/components/AppPage/AppPage';
import AppTag from '@/components/AppTag/AppTag';

type Assignment = {
  title: string;
  description: string;
  className: string;
  dueDate: string;
  submitted: string;
  total: string;
  level: string;
  levelColor: string;
  progress: number;
  icon: typeof FileTextOutlined;
  iconClass: string;
  completed: boolean;
};

const assignments: Assignment[] = [
  {
    title: 'Bài tập 04: Đệ quy và Cấu trúc dữ liệu',
    description: 'Cấu trúc dữ liệu & Giải thuật · Lớp K22-02-A',
    className: '18 Th12, 2023',
    dueDate: 'Hạn chót',
    submitted: '24',
    total: '45',
    level: 'Trung bình',
    levelColor: 'default',
    progress: 53,
    icon: FileTextOutlined,
    iconClass: 'bg-blue-100 text-blue-800',
    completed: false,
  },
  {
    title: 'Lab 07: CSS Grid & Flexbox Master',
    description: 'Lập trình Web · Lớp K21-B',
    className: '18 Th12, 2023',
    dueDate: 'Hạn chót',
    submitted: '40',
    total: '40',
    level: 'Dễ',
    levelColor: 'green',
    progress: 100,
    icon: FileDoneOutlined,
    iconClass: 'bg-blue-100 text-blue-800',
    completed: true,
  },
  {
    title: 'Phân tích Hệ thống AI hiện đại',
    description: 'Trí tuệ nhân tạo · Lớp K21-CNTT',
    className: '20 Th12, 2023',
    dueDate: 'Hạn chót',
    submitted: '0',
    total: '35',
    level: 'Khó',
    levelColor: 'red',
    progress: 0,
    icon: ExclamationCircleFilled,
    iconClass: 'bg-red-100 text-red-500',
    completed: false,
  },
];

const AssignmentRow = ({ assignment }: { assignment: Assignment }) => {
  const Icon = assignment.icon;

  return (
    <div className="grid gap-4 border-t border-slate-200 px-4 py-4 first:border-t-0 lg:grid-cols-[minmax(260px,2fr)_110px_95px_minmax(150px,1fr)_auto] lg:items-center">
      <div className="flex min-w-0 items-start gap-3">
        <div
          className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md ${assignment.iconClass}`}
        >
          <Icon />
        </div>
        <div className="min-w-0">
          <p className="font-semibold text-slate-800">{assignment.title}</p>
          <p className="mt-1 text-xs text-slate-500">
            {assignment.description}
          </p>
        </div>
      </div>

      <div className="text-xs text-slate-600">
        <p className="text-[10px] uppercase text-slate-400">Hạn chót</p>
        <p className="mt-1">{assignment.className}</p>
      </div>

      <div className="text-xs text-slate-600">
        <p className="text-[10px] uppercase text-slate-400">Độ khó</p>
        <AppTag color={assignment.levelColor} size="small" className="mt-1">
          {assignment.level}
        </AppTag>
      </div>

      <div>
        <div className="mb-1 flex justify-between text-[10px] text-slate-400">
          <span>Tiến độ chấm</span>
          <span className="font-medium text-blue-900">
            {assignment.submitted} / {assignment.total}
          </span>
        </div>
        <Progress
          percent={assignment.progress}
          showInfo={false}
          size="small"
          strokeColor="#3da879"
          trailColor="#e5eaec"
        />
      </div>

      <div className="flex items-center justify-end gap-2">
        <AppButton
          type="text"
          icon={<EditOutlined />}
          aria-label="Chỉnh sửa bài tập"
        />
        <AppButton
          type={assignment.completed ? 'default' : 'primary'}
          size="small"
          icon={
            assignment.completed ? <FileDoneOutlined /> : <CheckCircleFilled />
          }
        >
          {assignment.completed ? 'Xem kết quả' : 'Chấm điểm'}
        </AppButton>
      </div>
    </div>
  );
};

const MaterialScreen = () => {
  return (
    <AppPage titlePage="Trung tâm Bài tập" hiddenBackPage>
      <div className="mt-5 space-y-5">
        <div className="flex flex-col justify-between gap-3 lg:flex-row lg:items-center">
          <div className="flex flex-wrap gap-2">
            <Select
              defaultValue="all-classes"
              className="min-w-36"
              options={[{ value: 'all-classes', label: 'Tất cả Lớp học' }]}
            />
            <Select
              defaultValue="all-subjects"
              className="min-w-36"
              options={[{ value: 'all-subjects', label: 'Tất cả Môn học' }]}
            />
            <AppButton icon={<FilterOutlined />} type="default">
              Lọc nâng cao
            </AppButton>
          </div>
          <AppButton type="primary" icon={<PlusOutlined />}>
            Tạo Bài tập mới
          </AppButton>
        </div>

        <div className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,2fr)_minmax(230px,0.8fr)]">
          <AppCard className="overflow-hidden" bodyStyle={{ padding: 0 }}>
            <div className="flex flex-col justify-between gap-5 p-5 sm:flex-row sm:items-center">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
                  <UploadOutlined />
                </div>
                <div>
                  <AppTag color="green" size="small" shape="round">
                    ĐANG DIỄN RA
                  </AppTag>
                  <h2 className="mt-2 font-semibold text-slate-800">
                    Dự án Cuối kỳ: Phát triển Web Toàn diện
                  </h2>
                  <p className="mt-1 max-w-xl text-sm text-slate-500">
                    Sinh viên cần hoàn thành ứng dụng web có kết nối cơ sở dữ
                    liệu và xác thực người dùng.
                  </p>
                  <div className="mt-3 flex flex-wrap gap-4 text-xs text-slate-500">
                    <span>
                      <ClockCircleOutlined className="mr-1" />
                      Hạn: 24/12/2023
                    </span>
                    <span>
                      <FileTextOutlined className="mr-1" />
                      36/50 Sinh viên đã nộp
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex shrink-0 flex-col items-center">
                <Progress
                  type="circle"
                  percent={72}
                  size={72}
                  strokeColor="#55b487"
                  trailColor="#e7eeee"
                />
                <span className="mt-1 text-[10px] text-slate-400">
                  Hoàn thành
                </span>
              </div>
            </div>
          </AppCard>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-1">
            <AppCard className="border-0!" bodyStyle={{ padding: '16px 20px' }}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-500">
                    Tổng bài tập tháng này
                  </p>
                  <strong className="mt-1 block text-xl text-blue-950">
                    12
                  </strong>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-100 text-blue-900">
                  <FileTextOutlined />
                </div>
              </div>
            </AppCard>
            <AppCard
              className="border-l-2! border-l-red-500!"
              bodyStyle={{ padding: '16px 20px' }}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-500">Cần chấm điểm ngay</p>
                  <strong className="mt-1 block text-xl text-red-600">
                    08
                  </strong>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-100 text-red-600">
                  <FileDoneOutlined />
                </div>
              </div>
            </AppCard>
          </div>
        </div>

        <AppCard
          className="overflow-hidden p-0!"
          titleCard={
            <div className="flex flex-col justify-between gap-2 px-4 py-3 sm:flex-row sm:items-center">
              <h2 className="text-sm font-semibold text-blue-950">
                Danh sách Bài tập hiện tại
              </h2>
              <span className="text-xs text-slate-500">
                Sắp xếp theo:{' '}
                <strong className="text-slate-700">Mới nhất</strong>
              </span>
            </div>
          }
        >
          <div>
            {assignments.map(assignment => (
              <AssignmentRow key={assignment.title} assignment={assignment} />
            ))}
          </div>
          <div className="border-t border-slate-100 bg-slate-50 px-4 py-3 text-center">
            <AppButton
              type="link"
              icon={<ArrowRightOutlined />}
              iconPosition="end"
              className="text-xs"
            >
              Xem tất cả bài tập cũ
            </AppButton>
          </div>
        </AppCard>
      </div>
    </AppPage>
  );
};

export default MaterialScreen;
