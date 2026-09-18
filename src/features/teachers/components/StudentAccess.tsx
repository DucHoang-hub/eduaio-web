import {
  CopyOutlined,
  InboxOutlined,
  InfoCircleOutlined,
  MailOutlined,
  PlusOutlined,
  UploadOutlined,
} from '@ant-design/icons';
import type { FormInstance } from 'antd';
import { Col, Divider, Row, Tooltip, Typography, Upload } from 'antd';

import AppButton from '@/components/AppButton/AppButton';
import AppCard from '@/components/AppCard/AppCard';
import { FormField, InputField } from '@/components/Form';

const { Text, Title } = Typography;
const { Dragger } = Upload;

type StudentAccessProps = {
  form: FormInstance;
  onCopyCode: () => void;
};

const StudentAccess = ({ form, onCopyCode }: StudentAccessProps) => (
  <AppCard
    titleCard={
      <div className="flex items-center gap-2">
        <span className="text-lg font-semibold text-slate-800">
          3. Học viên & Phương thức tham gia
        </span>
      </div>
    }
  >
    <Text type="secondary" className="mb-4 block text-sm">
      Thêm trực tiếp bằng tài khoản hoặc chia sẻ mã QR / Đường link mời lớp
    </Text>

    <Divider className="my-4!" />

    <Row gutter={24}>
      <Col xs={24} md={12}>
        <div className="mb-3">
          <Text strong className="text-sm uppercase text-slate-500">
            Tải file danh sách (Excel / CSV)
          </Text>
        </div>
        <FormField name="studentListFile">
          <Dragger
            beforeUpload={() => false}
            accept=".xlsx,.xls,.csv"
            maxCount={1}
          >
            <p className="text-slate-300">
              <InboxOutlined className="text-4xl" />
            </p>
            <p className="text-sm font-medium text-slate-600">
              Kéo & thả file danh sách vào đây
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Hỗ trợ định dạng .xlsx, .xls, .csv (Tối đa 10MB)
            </p>
          </Dragger>
        </FormField>
        <AppButton
          type="default"
          icon={<UploadOutlined />}
          className="mt-3"
          block
        >
          Chọn tệp từ máy tính
        </AppButton>
      </Col>

      <Col xs={24} md={12}>
        <div className="mb-3">
          <Text strong className="text-sm uppercase text-slate-500">
            Mã lớp tham gia trực tiếp
          </Text>
        </div>
        <Text type="secondary" className="mb-3 block text-xs">
          Cung cấp mã để cho học sinh nhập trên ứng dụng điện thoại hoặc web học
          sinh.
        </Text>

        <div className="flex items-center justify-center rounded-xl border-2 border-dashed border-slate-200 bg-slate-50 p-6">
          <div className="text-center">
            <Title
              level={3}
              className="mb-1! font-mono tracking-widest text-slate-700"
            >
              {form.getFieldValue('classJoinCode') || 'EDUSYNC-789X'}
            </Title>
            <Tooltip title="Sao chép mã">
              <AppButton
                type="text"
                size="small"
                icon={<CopyOutlined />}
                onClick={onCopyCode}
              >
                Sao chép
              </AppButton>
            </Tooltip>
          </div>
        </div>

        <Divider className="my-4!" />

        <Text strong className="text-sm uppercase text-slate-500">
          Thêm nhanh qua Email / Mã học sinh
        </Text>

        <div className="mt-2 flex gap-2">
          <FormField name="inviteEmail" className="flex-1">
            <InputField
              placeholder="nhap.email@truong.edu.vn..."
              prefix={<MailOutlined className="text-slate-400" />}
            />
          </FormField>
          <AppButton icon={<PlusOutlined />} type="primary">
            Thêm
          </AppButton>
        </div>

        <div className="mt-2 flex items-center gap-1">
          <InfoCircleOutlined className="text-xs text-slate-400" />
          <Text type="secondary" className="text-xs">
            Đã kết nối cơ sở dữ liệu học sinh Khối 12 niên khóa 2023-2024
          </Text>
        </div>
      </Col>
    </Row>
  </AppCard>
);

export default StudentAccess;
