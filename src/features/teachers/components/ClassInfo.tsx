/* eslint-disable @typescript-eslint/no-explicit-any */

import { BankOutlined, HomeOutlined } from '@ant-design/icons';
import { type FormInstance, Segmented, Typography } from 'antd';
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
  CLASS_TYPE,
  getGradeLevelOptions,
  MAX_LENGTH_200,
  SCHOOL_LEVEL_OPTIONS,
  SEMESTER_OPTIONS,
  TEACHING_LOCATION_TYPE_OPTIONS,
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
    classType: initForm.classType || CLASS_TYPE.SCHOOL,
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
    teachingLocationType: initForm.teachingLocationType,
    locationAddress: initForm.locationAddress,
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
  titleCard,
}) => {
  const [internalForm] = useForm();
  const form = externalForm || internalForm;
  const isDetail = modeScreen === MODE_SCREEN.DETAIL;

  const formInitialValues =
    isDetail && initForm
      ? getDetailFormValues(initForm)
      : { classType: CLASS_TYPE.SCHOOL, ...initForm };

  const classType = useWatch('classType', form) || CLASS_TYPE.SCHOOL;
  const isTutor = classType === CLASS_TYPE.TUTOR;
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
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-100 pb-5">
        <div>
          <div className="text-lg font-semibold text-slate-800 mb-1">
            {!isDetail
              ? '1. Thông tin chung về Lớp học'
              : titleCard || 'Thông tin lớp học'}
          </div>
          <Text type="secondary" className="text-sm text-slate-500 block">
            {isTutor
              ? 'Thiết lập thông tin dành cho lớp gia sư, dạy kèm 1-1 hoặc nhóm nhỏ'
              : 'Định danh môn học, khối chuyên ban và phân phối thời khóa biểu'}
          </Text>
        </div>

        <div>
          <Segmented
            disabled={isDetail}
            value={classType}
            onChange={val => {
              form.setFieldValue('classType', val);
            }}
            options={[
              {
                label: (
                  <div className="flex items-center gap-1.5 px-2 py-1">
                    <BankOutlined />
                    <span>Lớp trường học</span>
                  </div>
                ),
                value: CLASS_TYPE.SCHOOL,
              },
              {
                label: (
                  <div className="flex items-center gap-1.5 px-2 py-1">
                    <HomeOutlined />
                    <span>Lớp gia sư / Dạy kèm</span>
                  </div>
                ),
                value: CLASS_TYPE.TUTOR,
              },
            ]}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        <FormField name="className" label="Tên lớp học" showRequiredMark>
          <InputField
            placeholder={
              isTutor
                ? 'VD: Kèm Toán 12 - Em Nam'
                : 'VD: Toán học Giải tích - 12A1'
            }
            size="large"
          />
        </FormField>

        <FormField name="classCode" label="Mã lớp học">
          <InputField
            placeholder={isTutor ? 'GS-TOAN12-01' : 'MATH12-A1-2024'}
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

        {/* Trường thông tin dành cho Lớp trường học */}
        {!isTutor && (
          <>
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

            {(shouldShowRoom || (isDetail && Boolean(initForm?.room))) && (
              <FormField name="room" label="Phòng học" showRequiredMark>
                <InputField placeholder="VD: Phòng B.204" size="large" />
              </FormField>
            )}
          </>
        )}

        {/* Trường thông tin dành cho Lớp gia sư */}
        {isTutor && (
          <>
            <FormField
              name="teachingLocationType"
              label="Hình thức địa điểm"
              showRequiredMark
            >
              <SelectField
                options={TEACHING_LOCATION_TYPE_OPTIONS}
                size="large"
                placeholder="Chọn hình thức địa điểm"
              />
            </FormField>

            <FormField
              name="locationAddress"
              label="Địa chỉ cụ thể / Link học"
              className="md:col-span-2"
            >
              <InputField
                placeholder="VD: Số 123 Đường Cầu Giấy, Hà Nội hoặc Link Google Meet / Zoom"
                size="large"
              />
            </FormField>
          </>
        )}

        <FormField
          name="description"
          label={
            isTutor
              ? 'Mục tiêu khóa học & lộ trình dạy kèm'
              : 'Mô tả môn học & yêu cầu đầu ra'
          }
          className="field-full"
        >
          <TextAreaField maxLength={MAX_LENGTH_200} />
        </FormField>
      </div>
    </AppForm>
  );
};

export default ClassInfo;
