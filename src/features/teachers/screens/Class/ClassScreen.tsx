import {
  CheckOutlined,
  DownloadOutlined,
  EllipsisOutlined,
  FilterOutlined,
  MessageOutlined,
  TeamOutlined,
  UserOutlined,
} from '@ant-design/icons';
import { Avatar, Select, type TableColumnsType } from 'antd';

import AppButton from '@/components/AppButton/AppButton';
import AppCard from '@/components/AppCard/AppCard';
import AppPage from '@/components/AppPage/AppPage';
import AppTable from '@/components/AppTable/AppTable';
import AppTag from '@/components/AppTag/AppTag';
import { useTeacherClassStore } from '@/features/teachers/stores/teacherClass.store';
import { MOCK_CLASS_STUDENTS } from '@/mocks/teacher';

import type { ClassStudent } from '../../types/teacher.types';

const studentColumns: TableColumnsType<ClassStudent> = [
  {
    title: 'Học sinh',
    dataIndex: 'name',
    key: 'name',
    render: (_, student) => (
      <div className="flex items-center gap-3">
        <Avatar
          style={{ backgroundColor: student.color }}
          icon={<UserOutlined />}
        />
        <div>
          <p className="font-semibold text-slate-800">{student.name}</p>
          <p className="text-xs text-slate-500">{student.role}</p>
        </div>
      </div>
    ),
  },
  {
    title: 'ID',
    dataIndex: 'id',
    key: 'id',
    render: value => <span className="text-slate-600">{value}</span>,
  },
  {
    title: 'Trạng thái',
    dataIndex: 'status',
    key: 'status',
    render: status => (
      <AppTag
        color={status === 'Có mặt' ? 'green' : 'red'}
        shape="round"
        size="small"
      >
        {status}
      </AppTag>
    ),
  },
  {
    title: 'GPA',
    dataIndex: 'gpa',
    key: 'gpa',
    render: value => <strong className="text-slate-700">{value}</strong>,
  },
  {
    title: 'Thao tác',
    key: 'action',
    align: 'right',
    render: () => (
      <AppButton
        type="text"
        icon={<EllipsisOutlined />}
        aria-label="Thao tác"
      />
    ),
  },
];

const schedule = [
  {
    time: '08:00',
    title: 'Toán học nâng cao',
    detail: 'Phòng học 402 · Đã xong',
    className: 'border-l-blue-800 bg-blue-50',
  },
  {
    time: '10:15',
    title: 'Vật lý Đại cương',
    detail: 'Phòng Lab A · Đang diễn ra',
    className: 'border-l-emerald-700 bg-emerald-50',
  },
  {
    time: '13:30',
    title: 'Sinh hoạt lớp',
    detail: 'Phòng học 402 · Chờ',
    className: 'border-l-slate-300 bg-slate-100',
  },
];

const ClassScreen = () => {
  const { classes, selectedClassId } = useTeacherClassStore();
  const currentClass =
    classes.find(c => c.id === selectedClassId) || classes[0];

  return (
    <AppPage titlePage="Thông tin lớp học">
      <div className="mt-5 space-y-5">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <h2 className="text-xl font-bold text-slate-800">
              {currentClass ? currentClass.className : 'Toán Giải tích - 12A1'}
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              {currentClass
                ? `${currentClass.classCode} · ${currentClass.semester || 'Học kỳ 2'} · Năm học ${currentClass.academicYear || '2023-2024'} · ${currentClass.room || 'Phòng 402'}`
                : 'Lớp 12A1 · Học kỳ 2 · Năm học 2023-2024'}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <AppButton icon={<CheckOutlined />}>Điểm danh</AppButton>
            <AppButton icon={<MessageOutlined />}>Gửi thông báo</AppButton>
            <AppButton icon={<DownloadOutlined />}>Xuất danh sách</AppButton>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5">
          <div className="grid grid-cols-2 gap-3">
            <AppCard titleCard="Thời khóa biểu hôm nay">
              <div className="space-y-3">
                {schedule.map(item => (
                  <div
                    key={item.time}
                    className={`rounded-md border-l-2 p-3 ${item.className}`}
                  >
                    <div className="flex gap-3">
                      <span className="font-mono text-[11px] text-slate-500">
                        {item.time}
                      </span>
                      <div>
                        <p className="text-xs font-semibold text-slate-700">
                          {item.title}
                        </p>
                        <p className="mt-1 text-[11px] text-slate-500">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </AppCard>
          </div>

          <AppTable
            rowKey="key"
            dataSource={MOCK_CLASS_STUDENTS}
            columns={studentColumns as TableColumnsType}
            pagination={false}
            titleTable={
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div className="flex items-center gap-2">
                  <TeamOutlined className="text-blue-800" />
                  <h2 className="font-semibold text-slate-800">
                    Danh sách học sinh ({MOCK_CLASS_STUDENTS.length})
                  </h2>
                </div>
                <Select
                  size="small"
                  defaultValue="name"
                  suffixIcon={<FilterOutlined />}
                  options={[{ value: 'name', label: 'Sắp xếp theo tên' }]}
                />
              </div>
            }
          />
        </div>
      </div>
    </AppPage>
  );
};

export default ClassScreen;
