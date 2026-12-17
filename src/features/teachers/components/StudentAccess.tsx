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
import { AppForm, FormField, InputField, UploadField } from '@/components/Form';

import { validateStudentListFile } from '../schemas/teacher.schemas';

const { Text, Title } = Typography;

type StudentAccessProps = {
  form: FormInstance;
  onCopyCode: () => void;
};

const StudentAccess = ({ form, onCopyCode }: StudentAccessProps) => (
  <AppForm
    form={form}
    className="card-base p-7! md:p-8!"
    style={{ padding: '28px' }}
  >
    <div className="mb-1 text-lg font-semibold">
      3. Học viên & Phương thức tham gia
    </div>
    <Text type="secondary" className="mb-6 block text-sm">
      Thêm trực tiếp bằng tài khoản hoặc chia sẻ mã QR / Đường link mời lớp
    </Text>
    <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
      <div>
        <FormField
          name="studentListFile"
          label="Tải file danh sách học sinh (Excel / CSV)"
          valuePropName="fileList"
          getValueFromEvent={e => e?.fileList}
        >
          <UploadField
            accept=".csv,.xlsx,.xls"
            beforeUpload={validateStudentListFile}
            maxCount={1}
          >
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
                <InboxOutlined /> .csv, .xlsx, .xls (tối đa 10MB)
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
  </AppForm>
);

export default StudentAccess;
