import { EditOutlined, EyeOutlined } from '@ant-design/icons';
import { generatePath, Link, useSearchParams } from 'react-router';

import AppPage from '@/components/AppPage/AppPage';
import AppSearchFilter from '@/components/AppSearchFilter/AppSearchFilter';
import AppHeaderTable from '@/components/AppTable/AppHeaderTable';
import AppTable from '@/components/AppTable/AppTable';
import AppTag from '@/components/AppTag/AppTag';
import { FormField, InputField, SelectField } from '@/components/Form';
import { useAntdPagination, useQueryState } from '@/hooks';
import { getTableIndex } from '@/utils';

import { MEMBER_ENDPOINT_OPERATION, MEMBER_STATUS } from '../constants';
import { MemberPaths } from '../constants/member.paths';
import { initSearchMemberValues } from '../schemas/member.schemas';
import {
  useGetMemberList,
  useGetMemberOptions,
} from '../services/member.services';
import { type Member, type QuerySearchMember } from '../types/member.types';

const MemberListScreen = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [querySearch, serQuerySearch] = useQueryState<QuerySearchMember>({
    initValue: structuredClone(initSearchMemberValues),
  });

  const hasQueryInUrl = searchParams.toString().length > 0;
  const { data, isFetching } = useGetMemberList(querySearch, {
    enabled: hasQueryInUrl,
  });

  const { data: joinedChannelOptions, isLoading: isLoadingChannelOptions } =
    useGetMemberOptions(MEMBER_ENDPOINT_OPERATION.JOINED_CHANNEL);
  const { data: joinedStatusOptions, isLoading: isLoadingJoined } =
    useGetMemberOptions(MEMBER_ENDPOINT_OPERATION.JOINED_STATUS);

  const columns = [
    {
      title: 'Stt',
      key: 'stt',
      render: (_: unknown, __: unknown, index: number) =>
        getTableIndex(index, querySearch.page, querySearch.perPage),
    },
    {
      title: 'Mã hội viên',
      dataIndex: 'memberId',
      key: 'memberId',
      render: (memberId: string) => {
        return (
          <Link
            to={generatePath(MemberPaths.MEMBER_DETAIL, {
              id: String(memberId),
            })}
            className="underline!"
          >
            {memberId}
          </Link>
        );
      },
    },
    {
      title: 'Tên khách hàng',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Số điện thoại',
      dataIndex: 'phone',
      key: 'phone',
    },
    {
      title: 'Số CMND/CCCD',
      dataIndex: 'idCard',
      key: 'idCard',
    },
    {
      title: 'Thâm niên',
      dataIndex: 'seniority',
      key: 'seniority',
    },
    {
      title: 'Trạng thái',
      dataIndex: 'joinedStatus',
      key: 'joinedStatus',
      render: (data: string) => {
        const isJoined = data === MEMBER_STATUS.JOINED;
        return (
          <AppTag
            shape="round"
            variant="outlined"
            color={isJoined ? 'green' : 'default'}
          >
            {isJoined ? 'Đã tham gia' : 'Chưa tham gia'}
          </AppTag>
        );
      },
    },
    {
      title: 'Ngày tham gia',
      dataIndex: 'joinedDate',
      key: 'joinedDate',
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
      render: (data: Member) => {
        return (
          <div className="flex items-center gap-4">
            <Link
              to={generatePath(MemberPaths.MEMBER_DETAIL, {
                id: String(data.memberId),
              })}
            >
              <EyeOutlined className="cursor-pointer" />
            </Link>
            <EditOutlined className="cursor-pointer" />
          </div>
        );
      },
    },
  ];

  const handleSearch = (values: QuerySearchMember) => serQuerySearch(values);

  const pagination = useAntdPagination({
    metadata: data?.metadata,
    onPageChange: (page, perPage) =>
      serQuerySearch({ ...querySearch, page, perPage }),
  });

  return (
    <AppPage
      titlePage="Quản lý hội viên"
      breadcrumb={[{ title: 'Vận hành chương trình' }, { title: 'Hội viên' }]}
      hiddenBackPage
      search={
        <AppSearchFilter
          initFormSearch={querySearch}
          onFinishSearch={handleSearch}
          onResetForm={() => {
            serQuerySearch(initSearchMemberValues);
            setSearchParams({});
          }}
        >
          <div className="grid grid-cols-4 gap-5">
            <FormField name="filterName" label="Tên khách hàng">
              <InputField />
            </FormField>

            <FormField name="filterPhone" label="Số điện thoại">
              <InputField />
            </FormField>

            <FormField name="filterIdCard" label="Số CMND/CCCD">
              <InputField />
            </FormField>

            <FormField name="filterMemberId" label="Mã hội viên">
              <InputField />
            </FormField>

            <FormField name="memberId" label="Thâm niên (tháng)">
              <InputField />
            </FormField>

            <FormField name="voucher" label="Voucher Code">
              <InputField />
            </FormField>

            <FormField name="contract" label="Số hợp đồng">
              <InputField />
            </FormField>

            <FormField name="filterJoinedStatus" label="Trạng thái tham gia">
              <SelectField
                loading={isLoadingJoined}
                options={joinedStatusOptions}
                fieldNames={{
                  label: 'title',
                  value: 'code',
                }}
              />
            </FormField>

            <FormField name="filterJoinedChannel" label="Kênh tham gia">
              <SelectField
                loading={isLoadingChannelOptions}
                options={joinedChannelOptions}
                fieldNames={{
                  label: 'title',
                  value: 'code',
                }}
              />
            </FormField>
          </div>
        </AppSearchFilter>
      }
    >
      <AppTable
        className="mt-5"
        loading={isFetching}
        header={
          <AppHeaderTable
            title="Danh sách hội viên"
            resultSearch={`${data?.metadata.total ?? 0} bản ghi`}
          />
        }
        rowKey={record => record.memberId}
        columns={columns}
        dataSource={hasQueryInUrl ? data?.data : []}
        pagination={pagination}
      />
    </AppPage>
  );
};

export default MemberListScreen;
