import type { FC } from 'react';

import AppTable from '@/components/AppTable/AppTable';
import AppTag from '@/components/AppTag/AppTag';
import { FormField, SelectField } from '@/components/Form';

import { membershipThemes, programOptions } from '../../constants';
import type { MemberDetail } from '../../types/member.types';
import CardItemCampaign from '../CardItemCampaign/CardItemCampaign';
import InfoItem from '../InfoItem/InfoItem';

type CustomerInfoTabProps = {
  memberDetail?: MemberDetail;
};

const CustomerInfoTab: FC<CustomerInfoTabProps> = ({ memberDetail }) => {
  const columns = [
    {
      title: 'STT',
      dataIndex: 'key',
      key: 'key',
    },
    {
      title: 'Số hợp đồng',
      dataIndex: 'contractNumber',
      key: 'contractNumber',
    },
    {
      title: 'Loại dịch vụ',
      dataIndex: 'serviceType',
      key: 'serviceType',
    },
    {
      title: 'Ngày bắt đầu',
      dataIndex: 'startDate',
      key: 'startDate',
    },
    {
      title: 'Ngày hủy',
      dataIndex: 'cancelDate',
      key: 'cancelDate',
    },
    {
      title: 'Tình trạng',
      dataIndex: 'status',
      key: 'status',
    },
    {
      title: 'Vùng - Tỉnh - Chi nhánh',
      dataIndex: 'branch',
      key: 'branch',
    },
    {
      title: 'Địa chỉ lắp đặt',
      dataIndex: 'installationAddress',
      key: 'installationAddress',
    },
  ];

  return (
    <>
      <div className="bg-gray-50/60 rounded-xl border border-gray-200 p-5">
        <h5 className="text-sm font-semibold text-gray-800 border-b border-gray-100 pb-2.5">
          Thông tin cá nhân
        </h5>

        <div className="mt-2.5 grid grid-cols-3 gap-x-16 gap-y-4">
          <InfoItem label="Tên khách hàng" value={memberDetail?.profile.name} />
          <InfoItem
            label="Member ID"
            value={memberDetail?.profile.idCard.number}
          />
          <InfoItem label="Số điện thoại" value={memberDetail?.profile.phone} />
          <InfoItem
            label="Số CMND/CCCD"
            value={memberDetail?.profile.idCard.number}
          />
          <InfoItem
            label="Ngày cấp"
            value={memberDetail?.profile.idCard.issuedDate}
          />
          <InfoItem
            label="Nơi cấp"
            value={memberDetail?.profile.idCard.issuedPlace}
          />
          <InfoItem label="Email" value={memberDetail?.profile.email} />
          <InfoItem label="Giới tính" value={memberDetail?.profile.gender} />
          <InfoItem
            label="Địa chỉ thường trú"
            value={memberDetail?.profile.address.permanent}
          />
          <InfoItem
            label="Địa chỉ liên hệ"
            value={memberDetail?.profile.address.contact}
          />
        </div>
      </div>

      <div className="bg-gray-50/60 rounded-xl border border-gray-200 p-5 mt-4">
        <h5 className="text-sm font-semibold text-gray-800 border-b border-gray-100 pb-2.5">
          Thông tin hội viên
        </h5>

        <div className="mt-2.5 grid grid-cols-3 gap-x-16 gap-y-4">
          <InfoItem
            label="Phân loại khách hàng"
            value={memberDetail?.membershipInfo.customerType}
          />
          <InfoItem
            label="Trạng thái xác thực"
            value={
              <AppTag shape="round" color="blue" variant="outlined">
                Full KYC
              </AppTag>
            }
          />
          <InfoItem
            label="Trạng thái hội viên"
            value={
              <AppTag shape="round" color="green" variant="outlined">
                Đã tham gia
              </AppTag>
            }
          />
          <InfoItem label="Mã hội viên" value="HV2021031501" />
          <InfoItem
            label="Ngày xác thực"
            value={memberDetail?.membershipInfo.joinedDate}
          />
          <InfoItem
            label="Kênh tham gia"
            value={memberDetail?.membershipInfo.joinedChannel}
          />
          <InfoItem
            label="Thời gian tham gia"
            value={memberDetail?.membershipInfo.joinedDate}
          />
          <InfoItem
            label="Thâm niên"
            value={memberDetail?.membershipInfo.seniority}
          />
        </div>

        <div className="mt-4">
          <h5 className="border-t border-gray-100 pt-3 text-sm font-semibold mb-5">
            Chương trình Loyalty
          </h5>

          <FormField label="Chương trình:" layout="horizontal">
            <SelectField
              options={programOptions}
              fieldNames={{
                label: 'label',
                value: 'value',
              }}
            />
          </FormField>

          <div className="grid grid-cols-6 gap-4 mt-5">
            <CardItemCampaign
              title="Hạng hội viên"
              value="Vàng"
              description="Ngày hiệu lực hạng: 01/01/2023"
              theme={membershipThemes.blue}
              className="col-span-3"
            />
            <CardItemCampaign
              title="Điểm hiện tại"
              value="10.000 FGold"
              description="Sắp hết hạn: 2.000 FGold"
              theme={membershipThemes.green}
              className="col-span-3"
            />
            <CardItemCampaign
              title="Hạng hội viên"
              value="Vàng"
              description="Ngày hiệu lực hạng: 01/01/2023"
              theme={membershipThemes.red}
              className="col-span-2"
            />
            <CardItemCampaign
              title="Hạng hội viên"
              value="Vàng"
              description="Ngày hiệu lực hạng: 01/01/2023"
              theme={membershipThemes.orange}
              className="col-span-2"
            />
            <CardItemCampaign
              title="Hạng hội viên"
              value="Vàng"
              description="Ngày hiệu lực hạng: 01/01/2023"
              theme={membershipThemes.purple}
              className="col-span-2"
            />
          </div>
        </div>
      </div>

      <div className="bg-gray-50/60 rounded-xl border border-gray-200 p-5 mt-4">
        <h5 className="text-sm font-semibold text-gray-800 border-b border-gray-100 pb-2.5">
          Dịch vụ của Hội viên
        </h5>

        <AppTable
          className="shadow-none border-none"
          dataSource={memberDetail?.programs ?? []}
          columns={columns}
          pagination={false}
        />
      </div>
    </>
  );
};

export default CustomerInfoTab;
