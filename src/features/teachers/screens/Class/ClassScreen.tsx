/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  CheckOutlined,
  DownloadOutlined,
  EllipsisOutlined,
  FilterOutlined,
  MessageOutlined,
  TeamOutlined,
  UserOutlined,
} from '@ant-design/icons';
import { Avatar, Progress, Select, type TableColumnsType } from 'antd';

import AppButton from '@/components/AppButton/AppButton';
import AppCard from '@/components/AppCard/AppCard';
import AppPage from '@/components/AppPage/AppPage';
// import AppHeaderTable from '@/components/AppTable/AppHeaderTable';
import AppTable from '@/components/AppTable/AppTable';
import AppTag from '@/components/AppTag/AppTag';
import { AppForm, FormField, InputField } from '@/components/Form';
import { useTeacherClassStore } from '@/features/teachers/stores/teacherClass.store';
import { useQueryState } from '@/hooks';

type Student = {
  key: string;
  name: string;
  role: string;
  id: string;
  status: 'Có mặt' | 'Vắng mặt';
  gpa: number;
  color: string;
};

const students: Student[] = [
  {
    key: '1',
    name: 'Nguyễn Văn An',
    role: 'Lớp trưởng',
    id: '2023801',
    status: 'Có mặt',
    gpa: 9.2,
    color: '#d9b08c',
  },
  {
    key: '2',
    name: 'Lê Thị Mai',
    role: 'Bí thư',
    id: '2023815',
    status: 'Có mặt',
    gpa: 8.8,
    color: '#d6c0ac',
  },
  {
    key: '3',
    name: 'Trần Minh Quân',
    role: 'Học sinh',
    id: '2023828',
    status: 'Vắng mặt',
    gpa: 7.5,
    color: '#7d8f9c',
  },
  {
    key: '4',
    name: 'Phạm Hải Yến',
    role: 'Học sinh',
    id: '2023842',
    status: 'Có mặt',
    gpa: 8.1,
    color: '#d5a5a2',
  },
  {
    key: '5',
    name: 'Hoàng Đức Thắng',
    role: 'Học sinh',
    id: '2023856',
    status: 'Có mặt',
    gpa: 8.9,
    color: '#b8c3cd',
  },
];

const studentColumns: TableColumnsType<Student> = [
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

  const [querySearch, setQuerySearch] = useQueryState({
    initValue: structuredClone({}),
  });
  const handleSearch = (values: any) => setQuerySearch(values);
  return (
    <AppPage
      titlePage="Thông tin lớp học"
      search={
        <AppForm onFinish={handleSearch} initialValues={querySearch}>
          <div className="mb-4">
            <div>Nhập tên lớp học</div>
            <FormField name="className">
              <InputField />
            </FormField>
          </div>
        </AppForm>
      }
    >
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
            <AppCard titleCard="Hiệu suất học tập">
              <div className="flex items-center justify-between text-sm text-slate-500">
                <span>Điểm trung bình lớp</span>
                <strong className="text-xl text-slate-800">8.4</strong>
              </div>
              <Progress
                percent={84}
                showInfo={false}
                strokeColor="#087443"
                trailColor="#e7edf0"
              />
              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-lg bg-slate-100 p-3">
                  <p className="text-xs text-slate-500">Hoàn thành bài tập</p>
                  <strong className="text-lg text-slate-800">92%</strong>
                </div>
                <div className="rounded-lg bg-slate-100 p-3">
                  <p className="text-xs text-slate-500">Tỷ lệ chuyên cần</p>
                  <strong className="text-lg text-slate-800">98.5%</strong>
                </div>
              </div>
              <p className="mt-4 border-t border-dashed border-slate-200 pt-4 text-xs italic text-slate-500">
                “Lớp đang có tiến bộ tốt trong các môn tự nhiên so với tháng
                trước.”
              </p>
            </AppCard>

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
            dataSource={students}
            columns={studentColumns as TableColumnsType}
            pagination={false}
            titleTable={
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div className="flex items-center gap-2">
                  <TeamOutlined className="text-blue-800" />
                  <h2 className="font-semibold text-slate-800">
                    Danh sách học sinh (32)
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
