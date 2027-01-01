import { EditOutlined } from '@ant-design/icons';
import {
  Button,
  InputNumber,
  Modal,
  type TableColumnsType,
  Tooltip,
} from 'antd';
import { useState } from 'react';
import { generatePath, Link, useSearchParams } from 'react-router';

import InfoIcon from '@/assets/svgs/info-icon.svg?react';
import AppMessage from '@/components/AppMessage/AppMessage';
import AppPage from '@/components/AppPage/AppPage';
import AppSearchFilter from '@/components/AppSearchFilter/AppSearchFilter';
import AppHeaderTable from '@/components/AppTable/AppHeaderTable';
import AppTable from '@/components/AppTable/AppTable';
import AppTag from '@/components/AppTag/AppTag';
import { AppForm, FormField, InputField, useForm } from '@/components/Form';
import { useAntdPagination, useQueryState } from '@/hooks';
import { getTableIndex } from '@/utils';

import StudentColorPicker from '../../components/StudentColorPicker';
import { CLASS_TYPE } from '../../constants/teacher.constants';
import { TeacherPaths } from '../../constants/teacher.paths';
import { getStudentApiErrorMessage } from '../../helpers/teacher.helpers';
import { initSearchStudentValues } from '../../schemas/rules-executions.schemas';
import { createAddStudentSchema } from '../../schemas/teacher.schemas';
import {
  useGetClassStudents,
  useGetStudentList,
  useUpdateClassStudent,
} from '../../services/teacher.services';
import type {
  AddStudentFormValues,
  QuerySearchStudent,
  Student,
} from '../../types/teacher.types';
import {
  formatVndCurrency,
  vndInputFormatter,
  vndInputParser,
} from '../../utils/teachers.utils';

type StudentSearchField = 'name' | 'phone' | 'studentId' | 'class';

type StudentListScreenProps = {
  showAttendance?: boolean;
  titlePage?: string;
  hideTitle?: boolean;
  embedded?: boolean;
  hiddenSearchFields?: StudentSearchField[];
  classId?: string;
  classType?: 'SCHOOL' | 'TUTOR';
};

const editStudentSchema = createAddStudentSchema(true);

const StudentListScreen = ({
  showAttendance = false,
  titlePage = 'QUẢN LÝ DANH SÁCH HỌC SINH',
  hideTitle = false,
  embedded = false,
  hiddenSearchFields = [],
  classId,
  classType,
}: StudentListScreenProps) => {
  const isTutor = classType === CLASS_TYPE.TUTOR;
  const [, setSearchParams] = useSearchParams();
  const [querySearch, setQuerySearch] = useQueryState<QuerySearchStudent>({
    initValue: initSearchStudentValues,
  });
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const [editForm] = useForm();
  const { mutate: updateClassStudent, isPending: isUpdating } =
    useUpdateClassStudent();

  const currentPage = Number(querySearch.page) || 1;
  const currentPerPage = Number(querySearch.perPage) || 20;
  const filterName = querySearch.filterName?.trim() || undefined;
  const filterPhone = querySearch.filterPhone?.trim() || undefined;
  const filterStudentId = isTutor
    ? undefined
    : querySearch.filterStudentId?.trim() || undefined;
  const filterClass = querySearch.filterClass?.trim() || undefined;

  const { data: globalData, isFetching: isFetchingGlobal } = useGetStudentList(
    {
      page: currentPage,
      perPage: currentPerPage,
      filterName: filterName ?? '',
      filterPhone: filterPhone ?? '',
      filterStudentId: filterStudentId ?? '',
      filterClass: filterClass ?? '',
    },
    {
      enabled: !classId,
    }
  );

  const { data: classData, isFetching: isFetchingClass } = useGetClassStudents(
    {
      classId,
      page: currentPage,
      perPage: currentPerPage,
      filterName,
      filterPhone,
      filterStudentId,
    },
    {
      enabled: Boolean(classId),
    }
  );

  const data = classId ? classData : globalData;
  const isFetching = classId ? isFetchingClass : isFetchingGlobal;

  const handleOpenEdit = (student: Student) => {
    setEditingStudent(student);
    editForm.setFieldsValue({
      name: student.name,
      phone: student.phone || '',
      email: student.email || '',
      sessionFee: student.sessionFee ?? undefined,
      color: student.color ?? null,
    });
  };

  const handleCloseEdit = () => {
    if (isUpdating) return;
    setEditingStudent(null);
    editForm.resetFields();
  };

  const handleSaveEdit = async () => {
    if (!classId || !editingStudent || isUpdating) return;

    let values: Partial<AddStudentFormValues>;
    try {
      values =
        (await editForm.validateFields()) as Partial<AddStudentFormValues>;
    } catch {
      return;
    }

    updateClassStudent(
      {
        classId,
        studentId: editingStudent.studentId,
        name: values.name?.trim(),
        phone: values.phone?.trim() ?? '',
        email: values.email?.trim() ?? '',
        sessionFee:
          typeof values.sessionFee === 'number' &&
          Number.isFinite(values.sessionFee)
            ? values.sessionFee
            : null,
        color: values.color?.trim() || null,
      },
      {
        onSuccess: () => {
          AppMessage.success('Cập nhật thông tin học sinh thành công!');
          setEditingStudent(null);
          editForm.resetFields();
        },
        onError: error => {
          AppMessage.error(getStudentApiErrorMessage(error));
        },
      }
    );
  };

  const columns: TableColumnsType<Student> = [
    {
      title: 'Stt',
      key: 'stt',
      width: 64,
      render: (_: unknown, __: unknown, index: number) =>
        getTableIndex(index, currentPage, currentPerPage),
    },
    ...(!isTutor
      ? [
          {
            title: 'Mã học sinh',
            dataIndex: 'studentId',
            key: 'studentId',
            render: (studentId: string) => (
              <Link
                to={generatePath(TeacherPaths.STUDENT_DETAIL, {
                  id: String(studentId),
                })}
                className="underline! text-helper-link!"
              >
                {studentId}
              </Link>
            ),
          },
        ]
      : []),
    {
      title: 'Tên học sinh',
      dataIndex: 'name',
      key: 'name',
      render: (name: string, record: Student) => (
        <div className="flex items-center gap-2">
          {record.color ? (
            <span
              className="teacher-student-color-dot inline-block h-2.5 w-2.5 shrink-0 rounded-full border border-white shadow-xs"
              style={{ backgroundColor: record.color }}
              title={`Màu trên lịch: ${record.color}`}
            />
          ) : null}
          <span className="font-medium text-slate-800">{name}</span>
        </div>
      ),
    },
    {
      title: 'Số điện thoại',
      dataIndex: 'phone',
      key: 'phone',
    },
    ...(!isTutor
      ? [
          {
            title: 'Mã sinh viên',
            dataIndex: 'idStudent',
            key: 'idStudent',
          },
        ]
      : []),
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
    },
    {
      title: 'Học phí / buổi',
      dataIndex: 'sessionFee',
      key: 'sessionFee',
      align: 'right',
      render: (sessionFee?: number | null) => (
        <span className="whitespace-nowrap font-medium text-slate-700">
          {formatVndCurrency(sessionFee)}
        </span>
      ),
    },
    ...(showAttendance
      ? [
          {
            title: 'Điểm danh',
            dataIndex: 'attendanceStatus',
            key: 'attendanceStatus',
            render: (status: Student['attendanceStatus']) => {
              const color =
                status === 'Có mặt'
                  ? 'green'
                  : status === 'Muộn'
                    ? 'gold'
                    : status === 'Vắng mặt'
                      ? 'red'
                      : 'default';

              return (
                <AppTag color={color}>{status ?? 'Chưa điểm danh'}</AppTag>
              );
            },
          },
        ]
      : []),
    {
      title: 'Thao tác',
      key: 'action',
      align: 'center',
      render: (student: Student) => (
        <div className="flex items-center justify-center gap-1.5">
          {classId ? (
            <Tooltip title="Sửa học phí, màu lịch & thông tin">
              <Button
                type="text"
                size="small"
                icon={<EditOutlined />}
                onClick={() => handleOpenEdit(student)}
              >
                Sửa
              </Button>
            </Tooltip>
          ) : null}
          <Link
            to={generatePath(TeacherPaths.STUDENT_DETAIL, {
              id: String(student.studentId),
            })}
            className="text-helper-link! inline-flex items-center"
            title="Xem chi tiết"
          >
            <InfoIcon />
          </Link>
        </div>
      ),
    },
  ];

  const handleSearch = (values: QuerySearchStudent) =>
    setQuerySearch({ ...values, page: 1 });

  const pagination = useAntdPagination({
    metadata: data?.metadata,
    onPageChange: (page, perPage) =>
      setQuerySearch({ ...querySearch, page, perPage }),
  });

  const searchFilterContent = (
    <AppSearchFilter
      initFormSearch={querySearch}
      onFinishSearch={handleSearch}
      onResetForm={() => {
        setQuerySearch(initSearchStudentValues);
        setSearchParams({});
      }}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-y-3 gap-x-5">
        {!hiddenSearchFields.includes('name') && (
          <FormField name="filterName" label="Tên học sinh">
            <InputField placeholder="Nhập tên học sinh" />
          </FormField>
        )}

        <FormField name="filterPhone" label="Số điện thoại">
          <InputField placeholder="Nhập số điện thoại" />
        </FormField>

        {!isTutor && !hiddenSearchFields.includes('studentId') && (
          <FormField name="filterStudentId" label="Mã học sinh">
            <InputField placeholder="Nhập mã học sinh" />
          </FormField>
        )}

        {!hiddenSearchFields.includes('class') && (
          <FormField name="filterClass" label="Lớp">
            <InputField placeholder="Nhập tên lớp" />
          </FormField>
        )}
      </div>
    </AppSearchFilter>
  );

  const editModalContent = (
    <Modal
      title={
        editingStudent
          ? `Chỉnh sửa học sinh: ${editingStudent.name}`
          : 'Chỉnh sửa học sinh'
      }
      open={Boolean(editingStudent)}
      onCancel={handleCloseEdit}
      onOk={handleSaveEdit}
      okText="Lưu thay đổi"
      cancelText="Hủy"
      confirmLoading={isUpdating}
      destroyOnHidden
      width={560}
    >
      <AppForm
        form={editForm}
        schema={editStudentSchema}
        layout="vertical"
        className="pt-2"
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <FormField name="name" label="Tên học sinh" showRequiredMark>
            <InputField placeholder="Nhập tên học sinh" size="large" />
          </FormField>

          <FormField name="phone" label="Số điện thoại">
            <InputField placeholder="VD: 0912345678" size="large" />
          </FormField>

          <FormField name="email" label="Email">
            <InputField placeholder="VD: hocsinh@truong.edu.vn" size="large" />
          </FormField>

          <FormField name="sessionFee" label="Học phí / buổi (VNĐ)">
            <InputNumber
              className="w-full!"
              size="large"
              min={0}
              step={10000}
              placeholder="VD: 200.000"
              formatter={vndInputFormatter}
              parser={vndInputParser}
            />
          </FormField>

          <FormField
            name="color"
            label="Màu trên lịch"
            className="md:col-span-2"
          >
            <StudentColorPicker />
          </FormField>
        </div>
      </AppForm>
    </Modal>
  );

  const tableContent = (
    <AppTable
      className="mt-5"
      loading={isFetching}
      header={
        <AppHeaderTable
          title="Danh sách học sinh"
          resultSearch={`${data?.metadata?.total ?? 0} bản ghi`}
        />
      }
      rowKey={record => record.studentId}
      columns={columns}
      dataSource={data?.data ?? []}
      pagination={pagination}
    />
  );

  if (embedded) {
    return (
      <div className="space-y-4">
        {searchFilterContent}
        {tableContent}
        {editModalContent}
      </div>
    );
  }

  return (
    <AppPage
      titlePage={hideTitle ? undefined : titlePage}
      hiddenBackPage
      search={searchFilterContent}
    >
      {tableContent}
      {editModalContent}
    </AppPage>
  );
};

export default StudentListScreen;
