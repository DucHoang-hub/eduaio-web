import { Avatar, Spin, Tabs, type TabsProps } from 'antd';
import { useParams } from 'react-router';

import AppPage from '@/components/AppPage/AppPage';
import AppTag from '@/components/AppTag/AppTag';

import CustomerInfoTab from '../components/CustomerInfoTab/CustomerInfoTab';
import MembershipProgramTab from '../components/MembershipProgramTab/MembershipProgramTab';
import UpdateHistoryTab from '../components/UpdateHistoryTab/UpdateHistoryTab';
import { useGetMemberDetail } from './../services/member.services';

const MemberDetailScreen = () => {
  const { id } = useParams<{ id: string }>();
  const { data, isLoading } = useGetMemberDetail(id ?? '');

  const contentTabs: TabsProps['items'] = [
    {
      key: '1',
      label: 'Thông tin khách hàng',
      children: <CustomerInfoTab memberDetail={data} />,
    },
    {
      key: '2',
      label: 'Chương trình tham gia',
      children: <MembershipProgramTab />,
    },
    {
      key: '3',
      label: 'Lịch sử cập nhật',
      children: <UpdateHistoryTab />,
    },
  ];

  return (
    <Spin spinning={isLoading}>
      <AppPage
        titlePage="Chi tiết khách hàng"
        breadcrumb={[
          { title: 'Vận hành chương trình' },
          { title: 'Quản lý hội viên' },
          { title: data?.profile.name },
        ]}
      >
        <section className="bg-white px-4 py-3 rounded-lg mt-8 border border-gray-200 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Avatar size="large" />
            <div className="flex flex-col gap-2">
              <span className="text-md font-medium">{data?.profile.name}</span>
              <span className="text-xs text-gray-400">{`${data?.membershipInfo.memberId} . ${data?.membershipInfo.joinedChannel}`}</span>
            </div>
          </div>

          <AppTag color="green" shape="round" variant="outlined">
            Đã tham gia
          </AppTag>
        </section>

        <section className="bg-white p-4 rounded-lg border border-gray-200 mt-5">
          <Tabs defaultActiveKey="1" items={contentTabs} />
        </section>
      </AppPage>
    </Spin>
  );
};

export default MemberDetailScreen;
