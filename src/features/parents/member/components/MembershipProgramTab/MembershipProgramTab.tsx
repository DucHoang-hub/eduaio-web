import { EyeOutlined, SearchOutlined } from '@ant-design/icons';
import { Link } from 'react-router';

import AppButton from '@/components/AppButton/AppButton';
import AppHeaderTable from '@/components/AppTable/AppHeaderTable';
import AppTable from '@/components/AppTable/AppTable';
import AppTag from '@/components/AppTag/AppTag';
import {
  AppForm,
  FormAction,
  FormField,
  InputField,
  SelectField,
  useForm,
} from '@/components/Form';

import { campaignStatusOptions } from '../../constants';
import type { QuerySearchCampaignType } from '../../types/member.types';

const MembershipProgramTab = () => {
  const [form] = useForm();
  const columns = [
    {
      title: 'Stt',
      dataIndex: 'key',
      key: 'key',
    },
    {
      title: 'Tên chương trình',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Trạng thái',
      dataIndex: 'age',
      key: 'age',
      render: () => {
        return (
          <AppTag color="green" shape="round" variant="outlined">
            Đang hoạt động
          </AppTag>
        );
      },
    },
    {
      title: 'Thao tác',
      dataIndex: 'actions',
      key: 'actions',
      render: () => {
        return (
          <Link to="/">
            <EyeOutlined className="cursor-pointer" />
          </Link>
        );
      },
    },
  ];

  const dataSource = [
    {
      key: '1',
      name: 'Mike',
      age: 32,
      address: '10 Downing Street',
    },
    {
      key: 'actions',
      name: 'John',
      age: 42,
      address: '10 Downing Street',
    },
  ];

  const handleSearchCampaign = (values: QuerySearchCampaignType) => {
    // eslint-disable-next-line no-console
    console.log(values);
  };

  const handleClearSearchCampaign = () => {
    form.resetFields();
  };
  return (
    <>
      <div className="rounded-xl border border-gray-200 p-5">
        <AppForm
          form={form}
          initialValues={{ name: '', status: '1' }}
          onFinish={handleSearchCampaign}
        >
          <div className="flex items-center gap-5">
            <FormField label="Tên chương trình" name="name">
              <InputField placeholder="Nhập tên chương trình" />
            </FormField>

            <FormField label="Trạng thái chương trình" name="status">
              <SelectField options={campaignStatusOptions} />
            </FormField>
          </div>

          <FormAction className="mt-4">
            <AppButton onClick={handleClearSearchCampaign}>Huỷ</AppButton>
            <AppButton
              htmlType="submit"
              type="primary"
              icon={<SearchOutlined />}
            >
              Tìm kiếm
            </AppButton>
          </FormAction>
        </AppForm>
      </div>

      <div className="rounded-xl border border-gray-200 p-5 mt-4">
        <AppTable
          header={
            <AppHeaderTable
              title="Kết quả tìm kiếm"
              resultSearch="3 chương trình"
            />
          }
          columns={columns}
          dataSource={dataSource}
          className="p-0 border-0 shadow-none"
        />
      </div>
    </>
  );
};

export default MembershipProgramTab;
