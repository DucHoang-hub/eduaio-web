/* eslint-disable @typescript-eslint/no-explicit-any */

import { type FormInstance, Typography } from 'antd';
import { type FC, type ReactNode } from 'react';

import {
  AppForm,
  FormField,
  InputField,
  SelectField,
  TextAreaField,
  useForm,
  useWatch,
} from '@/components/Form';
import { MODE_SCREEN } from '@/constants/app.constants';

import {
  CLASS_FORMAT_TYPE,
  CLASS_FORMAT_TYPE_OPTIONS,
  getGradeLevelOptions,
  MAX_LENGTH_200,
  SCHOOL_LEVEL_OPTIONS,
  SEMESTER_OPTIONS,
} from '../constants/teacher.constants';
import {
  formatGradeLevel,
  formatSchoolLevel,
  formatSemester,
} from '../helpers/teacher.helpers';
import { classCreateSchema } from '../schemas/teacher.schemas';
import { useGetClassYears } from '../services/teacher.services';
import type { TeacherClassItem } from '../stores/teacherClass.store';

const { Text } = Typography;

const getOptionValue = (
  value: string | undefined,
  options: { label: string; value: string }[]
) =>
  options.find(option => option.value === value || option.label === value)
    ?.value ?? value;

const getDetailFormValues = (
  initForm: Partial<TeacherClassItem> & Record<string, any>
) => {
  const gradeLevel = initForm.gradeLevel?.replace(/^(khối|lớp)\s*/i, '');
  const gradeNumber = Number(gradeLevel);
  const inferredSchoolLevel =
    gradeNumber >= 1 && gradeNumber <= 5
      ? 'C1'
      : gradeNumber >= 6 && gradeNumber <= 9
        ? 'C2'
        : gradeNumber >= 10 && gradeNumber <= 12
          ? 'C3'
          : undefined;
  const normalizedSchoolLevel = getOptionValue(
    initForm.schoolLevel ? formatSchoolLevel(initForm.schoolLevel) : undefined,
    SCHOOL_LEVEL_OPTIONS
  );
  const schoolLevel =
    SCHOOL_LEVEL_OPTIONS.find(option => option.value === normalizedSchoolLevel)
      ?.value ??
    inferredSchoolLevel ??
    normalizedSchoolLevel;

  return {
    ...initForm,
    semester: getOptionValue(
      initForm.semester ? formatSemester(initForm.semester) : undefined,
      SEMESTER_OPTIONS
    ),
    schoolLevel,
    gradeLevel,
    organizationType: getOptionValue(
      initForm.organizationType,
      CLASS_FORMAT_TYPE_OPTIONS
    ),
  };
};

export type ClassInfoProps = {
  form?: FormInstance;
  modeScreen?: (typeof MODE_SCREEN)[keyof typeof MODE_SCREEN];
  initForm?: Partial<TeacherClassItem> & Record<string, any>;
  titleCard?: ReactNode;
};

const ClassInfo: FC<ClassInfoProps> = ({
  form: externalForm,
  modeScreen = MODE_SCREEN.CREATE,
  initForm,
}) => {
  const [internalForm] = useForm();
  const form = externalForm || internalForm;
  const isDetail = modeScreen === MODE_SCREEN.DETAIL;

  const formInitialValues =
    isDetail && initForm ? getDetailFormValues(initForm) : initForm;
  const organizationType = useWatch('organizationType', form);
  const schoolLevel = useWatch('schoolLevel', form);
  const { data: academicYears, isLoading: isYearsLoading } = useGetClassYears();

  const shouldShowRoom =
    organizationType === CLASS_FORMAT_TYPE.OFFLINE ||
    organizationType === CLASS_FORMAT_TYPE.HYBRID;

  const gradeLevelOptions = getGradeLevelOptions(schoolLevel).map(option => ({
    ...option,
    label: isDetail ? formatGradeLevel(option.value) : option.label,
  }));

  const handleSchoolLevelChange = () => {
    form.setFieldValue('gradeLevel', undefined);
  };

  return (
    <AppForm
      key={isDetail ? initForm?.id : 'create-class-info'}
      form={form}
      schema={classCreateSchema}
      initialValues={formInitialValues}
      disabled={isDetail}
      className="card-base p-7! md:p-8!"
      style={{ padding: '28px' }}
    >
      {!isDetail && (
        <div className="mb-6">
          <div className="text-lg font-semibold text-slate-800 mb-1">
            1. Thông tin chung về Lớp học
          </div>
          <Text type="secondary" className="text-sm text-slate-500 block">
            Định danh môn học, khối chuyên ban và phân phối thời khóa biểu
          </Text>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        <FormField name="className" label="Tên lớp học" showRequiredMark>
          <InputField
            placeholder="VD: Toán học Giải tích - 12A1"
            size="large"
          />
        </FormField>

        <FormField name="classCode" label="Mã lớp học">
          <InputField placeholder="MATH12-A1-2024" size="large" />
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
            options={academicYears}
            size="large"
            placeholder="Chọn niên khóa"
            loading={isYearsLoading}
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
            disabled={isDetail || !schoolLevel}
          />
        </FormField>

        {(shouldShowRoom || (isDetail && Boolean(initForm?.room))) && (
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
          className="field-full"
        >
          <TextAreaField maxLength={MAX_LENGTH_200} />
        </FormField>
      </div>
    </AppForm>
  );
};

export default ClassInfo;
