import {
  CopyOutlined,
  InboxOutlined,
  MailOutlined,
  PlusOutlined,
  UploadOutlined,
} from '@ant-design/icons';
import type { FormInstance } from 'antd';
import { Tooltip, Typography } from 'antd';

import AppButton from '@/components/AppButton/AppButton';
import AppCard from '@/components/AppCard/AppCard';
import { FormField, InputField, UploadField } from '@/components/Form';

const { Text, Title } = Typography;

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
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      <div>
        <FormField
          name="studentListFile"
          label="Tải file danh sách (Excel / CSV)"
          valuePropName="fileList"
          getValueFromEvent={e => e?.fileList}
        >
          <UploadField maxCount={1}>
            <div className="flex items-center gap-3">
              <AppButton
                type="default"
                icon={<UploadOutlined />}
                className="mt-3"
                block
              >
                Chọn tệp từ máy tính
              </AppButton>
              <span>
                <InboxOutlined /> .pdf, .doc, .docx, .xlsx, .jpg, .jpeg, .png
                (tối đa 10MB)
              </span>
            </div>
          </UploadField>
        </FormField>
      </div>

      <div>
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
      </div>
    </div>
  </AppCard>
);

export default StudentAccess;
