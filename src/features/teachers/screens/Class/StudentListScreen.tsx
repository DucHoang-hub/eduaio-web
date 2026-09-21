import type { TableColumnsType } from 'antd';
import { generatePath, Link, useSearchParams } from 'react-router';

import InfoIcon from '@/assets/svgs/info-icon.svg?react';
import AppPage from '@/components/AppPage/AppPage';
import AppSearchFilter from '@/components/AppSearchFilter/AppSearchFilter';
import AppHeaderTable from '@/components/AppTable/AppHeaderTable';
import AppTable from '@/components/AppTable/AppTable';
import { FormField, InputField } from '@/components/Form';
import { useAntdPagination, useQueryState } from '@/hooks';
import { getTableIndex } from '@/utils';

import { TeacherPaths } from '../../constants/teacher.paths';
import { initSearchStudentValues } from '../../schemas/teacher.schema';
import { useGetStudentList } from '../../services/teacher.services';
import type { QuerySearchStudent, Student } from '../../types/teacher.types';

const StudentListScreen = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [querySearch, serQuerySearch] = useQueryState<QuerySearchStudent>({
    initValue: structuredClone(initSearchStudentValues),
  });

  const hasQueryInUrl = searchParams.toString().length > 0;
  const { data, isFetching } = useGetStudentList(querySearch, {
    enabled: hasQueryInUrl,
  });

  const columns: TableColumnsType<Student> = [
    {
      title: 'Stt',
      key: 'stt',
      render: (_: unknown, __: unknown, index: number) =>
        getTableIndex(index, querySearch.page, querySearch.perPage),
    },
    {
      title: 'Mã hoc sinh',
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
    {
      title: 'Giới tính',
      dataIndex: 'gender',
      key: 'gender',
    },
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

  const handleSearch = (values: QuerySearchStudent) => serQuerySearch(values);

  const pagination = useAntdPagination({
    metadata: data?.metadata,
    onPageChange: (page, perPage) =>
      serQuerySearch({ ...querySearch, page, perPage }),
  });

  return (
    <AppPage
      titlePage="QUẢN LÝ DANH SÁCH HỌC "
      hiddenBackPage
      search={
        <AppSearchFilter
          initFormSearch={querySearch}
          onFinishSearch={handleSearch}
          onResetForm={() => {
            serQuerySearch(initSearchStudentValues);
            setSearchParams({});
          }}
        >
          <div className="grid grid-cols-4 gap-y-3 gap-x-5">
            <FormField name="filterName" label="Tên học sinh">
              <InputField />
            </FormField>

            <FormField name="filterPhone" label="Số điện thoại">
              <InputField />
            </FormField>

            <FormField name="filterStudentId" label="Mã sinh viên">
              <InputField />
            </FormField>

            <FormField name="filterfilterClass" label="Lớp">
              <InputField />
            </FormField>
          </div>
        </AppSearchFilter>
      }
    >
      {hasQueryInUrl && (
        <AppTable
          className="mt-5"
          loading={isFetching}
          header={
            <AppHeaderTable
              title="Danh sách học sinh"
              resultSearch={`${data?.metadata.total ?? 0} bản ghi`}
            />
          }
          rowKey={record => record.studentId}
          columns={columns}
          dataSource={hasQueryInUrl ? data?.data : []}
          pagination={pagination}
        />
      )}
    </AppPage>
  );
};

export default StudentListScreen;
