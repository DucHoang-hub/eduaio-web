import { InfoCircleOutlined } from '@ant-design/icons';
import { Col, Divider, Row, Tooltip, Typography } from 'antd';

import AppCard from '@/components/AppCard/AppCard';
import AppTag from '@/components/AppTag/AppTag';
import {
  FormField,
  InputField,
  SelectField,
  TextAreaField,
} from '@/components/Form';

import {
  CLASS_FORMAT_TYPE_OPTIONS,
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
  <AppCard
    titleCard={
      <div className="flex items-center gap-2">
        <span className="text-lg font-semibold text-slate-800">
          1. Thông tin chung về Lớp học
        </span>
        <Tooltip title="ID tự động sinh bởi hệ thống">
          <AppTag color="processing" size="small">
            <InfoCircleOutlined /> AUTO
          </AppTag>
        </Tooltip>
      </div>
    }
  >
    <Text type="secondary" className="mb-4 block text-sm">
      Định danh môn học, khối chuyên ban và phân phối thời khóa biểu
    </Text>

    <FormField
      name="className"
      label={
        <span>
          Tên lớp học <span className="text-red-500">*</span>
        </span>
      }
      rules={[{ required: true, message: 'Vui lòng nhập tên lớp học' }]}
    >
      <InputField placeholder="VD: Toán học Giải tích - 12A1" size="large" />
    </FormField>

    <Divider className="my-4!" />

    <Row gutter={16}>
      <Col xs={24} md={8}>
        <FormField name="classCode" label="Mã lớp học">
          <InputField
            prefix={<span className="font-mono text-slate-400">#</span>}
            placeholder="MATH12-A1-2024"
            size="large"
          />
        </FormField>
      </Col>
      <Col xs={24} md={8}>
        <FormField name="semester" label="Học kỳ">
          <SelectField
            options={SEMESTER_OPTIONS}
            size="large"
            placeholder="Chọn học kỳ"
          />
        </FormField>
      </Col>
      <Col xs={24} md={8}>
        <FormField name="academicYear" label="Niên khóa">
          <SelectField
            options={academicYearOptions}
            size="large"
            placeholder="Chọn niên khóa"
          />
        </FormField>
      </Col>
    </Row>

    <Divider className="my-4!" />

    <Row gutter={16}>
      <Col xs={24} md={8}>
        <FormField name="gradeLevel" label="Khối">
          <SelectField
            options={gradeLevelOptions}
            size="large"
            placeholder="Chọn khối"
          />
        </FormField>
      </Col>
      <Col xs={24} md={8}>
        <FormField name="room" label="Phòng học">
          <InputField placeholder="VD: Phòng B.204" size="large" />
        </FormField>
      </Col>
      <Col xs={24} md={8}>
        <FormField name="organizationType" label="Hình thức tổ chức">
          <SelectField
            options={CLASS_FORMAT_TYPE_OPTIONS}
            size="large"
            placeholder="Chọn hình thức"
          />
        </FormField>
      </Col>
    </Row>

    <Divider className="my-4!" />

    <FormField name="description" label="Mô tả môn học & yêu cầu đầu ra">
      <TextAreaField
        rows={4}
        placeholder="Chương trình Giải tích 12 chuyên sâu: Ứng dụng đạo hàm khảo sát hàm số, Nguyên hàm - Tích phân và ứng dụng thực tế..."
        showCount
        maxLength={500}
      />
    </FormField>
  </AppCard>
);

export default ClassInfo;
