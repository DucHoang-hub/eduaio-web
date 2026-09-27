import { Typography } from 'antd';

import AppCard from '@/components/AppCard/AppCard';
import {
  FormField,
  InputField,
  SelectField,
  TextAreaField,
  useAppForm,
  useWatch,
} from '@/components/Form';

import {
  CLASS_FORMAT_TYPE,
  CLASS_FORMAT_TYPE_OPTIONS,
  getGradeLevelOptions,
  MAX_LENGTH_200,
  SCHOOL_LEVEL_OPTIONS,
  SEMESTER_OPTIONS,
} from '../constants/teacher.constants';
import { classCreateSchema } from '../schemas/teacher.schemas';

const { Text } = Typography;

const academicYearOptions = [
  { label: '2023 - 2024', value: '2023-2024' },
  { label: '2024 - 2025', value: '2024-2025' },
  { label: '2025 - 2026', value: '2025-2026' },
];

const ClassInfo = () => {
  const { form } = useAppForm();
  const organizationType = useWatch('organizationType', form);
  const schoolLevel = useWatch('schoolLevel', form);

  const shouldShowRoom =
    organizationType === CLASS_FORMAT_TYPE.OFFLINE ||
    organizationType === CLASS_FORMAT_TYPE.HYBRID;

  const gradeLevelOptions = getGradeLevelOptions(schoolLevel);

  const handleSchoolLevelChange = () => {
    form?.setFieldValue('gradeLevel', undefined);
  };

  return (
    <AppCard
      titleCard="1. Thông tin chung về Lớp học"
      schema={classCreateSchema}
    >
      <Text type="secondary" className="mb-4 block text-sm">
        Định danh môn học, khối chuyên ban và phân phối thời khóa biểu
      </Text>
      <div className="grid grid-cols-1 gap-5 grid-cols-3">
        <FormField name="className" label="Tên lớp học" showRequiredMark>
          <InputField
            placeholder="VD: Toán học Giải tích - 12A1"
            size="large"
          />
        </FormField>

        <FormField name="classCode" label="Mã lớp học">
          <InputField
            prefix={<span className="font-mono text-slate-400">#</span>}
            placeholder="MATH12-A1-2024"
            size="large"
          />
        </FormField>
        <FormField name="semester" label="Học kỳ" showRequiredMark>
          <SelectField
            options={SEMESTER_OPTIONS}
            size="large"
            placeholder="Chọn học kỳ"
          />
        </FormField>
        <FormField name="academicYear" label="Niên khóa" showRequiredMark>
          <SelectField
            options={academicYearOptions}
            size="large"
            placeholder="Chọn niên khóa"
          />
        </FormField>

        <FormField name="schoolLevel" label="Cấp" showRequiredMark>
          <SelectField
            options={SCHOOL_LEVEL_OPTIONS}
            size="large"
            placeholder="Chọn cấp"
            onChange={handleSchoolLevelChange}
          />
        </FormField>
        <FormField name="gradeLevel" label="Khối" showRequiredMark>
          <SelectField
            options={gradeLevelOptions}
            size="large"
            placeholder={schoolLevel ? 'Chọn khối' : 'Vui lòng chọn cấp'}
            disabled={!schoolLevel}
          />
        </FormField>
        {shouldShowRoom && (
          <FormField name="room" label="Phòng học" showRequiredMark>
            <InputField placeholder="VD: Phòng B.204" size="large" />
          </FormField>
        )}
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
};

export default ClassInfo;
