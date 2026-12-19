import { type TableColumnsType } from 'antd';
import { generatePath, Link, useSearchParams } from 'react-router';

import InfoIcon from '@/assets/svgs/info-icon.svg?react';
import AppPage from '@/components/AppPage/AppPage';
import AppSearchFilter from '@/components/AppSearchFilter/AppSearchFilter';
import AppHeaderTable from '@/components/AppTable/AppHeaderTable';
import AppTable from '@/components/AppTable/AppTable';
import AppTag from '@/components/AppTag/AppTag';
import { FormField, InputField } from '@/components/Form';
import { useAntdPagination, useQueryState } from '@/hooks';
import { getTableIndex } from '@/utils';

import { TeacherPaths } from '../../constants/teacher.paths';
import { initSearchStudentValues } from '../../schemas/rules-executions.schemas';
import {
  useGetClassStudents,
  useGetStudentList,
} from '../../services/teacher.services';
import type { QuerySearchStudent, Student } from '../../types/teacher.types';

type StudentSearchField = 'name' | 'phone' | 'studentId' | 'class';

type StudentListScreenProps = {
  showAttendance?: boolean;
  titlePage?: string;
  hideTitle?: boolean;
  embedded?: boolean;
  hiddenSearchFields?: StudentSearchField[];
  classId?: string;
};

const StudentListScreen = ({
  showAttendance = false,
  titlePage = 'QUẢN LÝ DANH SÁCH HỌC SINH',
  hideTitle = false,
  embedded = false,
  hiddenSearchFields = [],
  classId,
}: StudentListScreenProps) => {
  const [, setSearchParams] = useSearchParams();
  const [querySearch, setQuerySearch] = useQueryState<QuerySearchStudent>({
    initValue: initSearchStudentValues,
  });

  const currentPage = Number(querySearch.page) || 1;
  const currentPerPage = Number(querySearch.perPage) || 20;
  const filterName = querySearch.filterName?.trim() || undefined;
  const filterPhone = querySearch.filterPhone?.trim() || undefined;
  const filterStudentId = querySearch.filterStudentId?.trim() || undefined;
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

  const columns: TableColumnsType<Student> = [
    {
      title: 'Stt',
      key: 'stt',
      render: (_: unknown, __: unknown, index: number) =>
        getTableIndex(index, currentPage, currentPerPage),
    },
    {
      title: 'Mã học sinh',
      dataIndex: 'studentId',
      key: 'studentId',
      render: (studentId: string) => {
        return (
          <Link
            to={generatePath(TeacherPaths.STUDENT_DETAIL, {
              id: String(studentId),
            })}
            className="underline! text-helper-link!"
          >
            {studentId}
          </Link>
        );
      },
    },
    {
      title: 'Tên học sinh',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Số điện thoại',
      dataIndex: 'phone',
      key: 'phone',
    },
    {
      title: 'Mã sinh viên',
      dataIndex: 'idStudent',
      key: 'idStudent',
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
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
      render: (data: Student) => {
        return (
          <Link
            to={generatePath(TeacherPaths.STUDENT_DETAIL, {
              id: String(data.studentId),
            })}
            className="text-helper-link! inline-block"
          >
            <InfoIcon />
          </Link>
        );
      },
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

        {!hiddenSearchFields.includes('studentId') && (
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
    </AppPage>
  );
};

export default StudentListScreen;
