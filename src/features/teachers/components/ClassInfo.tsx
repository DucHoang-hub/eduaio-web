import { Typography } from 'antd';

import AppCard from '@/components/AppCard/AppCard';
import {
  FormField,
  InputField,
  SelectField,
  TextAreaField,
} from '@/components/Form';
import { MESSAGE_ERROR } from '@/constants/message.constants';

import {
  CLASS_FORMAT_TYPE_OPTIONS,
  MAX_LENGTH_200,
  SEMESTER_OPTIONS,
} from '../constants/teacher.constants';

const { Text } = Typography;

const academicYearOptions = [
  { label: '2023 - 2024', value: '2023-2024' },
  { label: '2024 - 2025', value: '2024-2025' },
  { label: '2025 - 2026', value: '2025-2026' },
];

const gradeLevelOptions = [
  { label: 'Khối 10', value: '10' },
  { label: 'Khối 11', value: '11' },
  { label: 'Khối 12', value: '12' },
];

const ClassInfo = () => (
  <AppCard titleCard="1. Thông tin chung về Lớp học">
    <Text type="secondary" className="mb-4 block text-sm">
      Định danh môn học, khối chuyên ban và phân phối thời khóa biểu
    </Text>
    <div className="grid grid-cols-1 gap-5 grid-cols-3">
      <FormField
        name="className"
        label="Tên lớp học"
        rules={[{ required: true, message: MESSAGE_ERROR.ERR0000002 }]}
        showRequiredMark
      >
        <InputField placeholder="VD: Toán học Giải tích - 12A1" size="large" />
      </FormField>

      <div>
        <FormField name="classCode" label="Mã lớp học">
          <InputField
            prefix={<span className="font-mono text-slate-400">#</span>}
            placeholder="MATH12-A1-2024"
            size="large"
          />
        </FormField>
      </div>
      <div>
        <FormField name="semester" label="Học kỳ" showRequiredMark>
          <SelectField
            options={SEMESTER_OPTIONS}
            size="large"
            placeholder="Chọn học kỳ"
          />
        </FormField>
      </div>
      <div>
        <FormField name="academicYear" label="Niên khóa" showRequiredMark>
          <SelectField
            options={academicYearOptions}
            size="large"
            placeholder="Chọn niên khóa"
          />
        </FormField>
      </div>

      <div>
        <FormField name="gradeLevel" label="Khối" showRequiredMark>
          <SelectField
            options={gradeLevelOptions}
            size="large"
            placeholder="Chọn khối"
          />
        </FormField>
      </div>
      <div>
        <FormField name="room" label="Phòng học">
          <InputField placeholder="VD: Phòng B.204" size="large" />
        </FormField>
      </div>
      <div>
        <FormField
          name="organizationType"
          label="Hình thức tổ chức"
          showRequiredMark
        >
          <SelectField
            options={CLASS_FORMAT_TYPE_OPTIONS}
            size="large"
            placeholder="Chọn hình thức"
          />
        </FormField>
      </div>
      <FormField
        name="description"
        label="Mô tả môn học & yêu cầu đầu ra"
        className="col-span-3"
      >
        <TextAreaField maxLength={MAX_LENGTH_200} />
      </FormField>
    </div>
  </AppCard>
);

export default ClassInfo;
