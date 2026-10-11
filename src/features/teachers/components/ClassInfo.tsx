/* eslint-disable @typescript-eslint/no-explicit-any */

import { BankOutlined, HomeOutlined } from '@ant-design/icons';
import { ConfigProvider, type FormInstance, Segmented, Typography } from 'antd';
import { type FC, type ReactNode, useEffect, useMemo } from 'react';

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
    teachingLocation:
      initForm.teachingLocation || initForm.locationAddress || initForm.room,
    teachingLocationType: initForm.teachingLocationType,
    locationAddress: initForm.locationAddress,
  };
};

export type ClassInfoProps = {
  form?: FormInstance;
  modeScreen?: (typeof MODE_SCREEN)[keyof typeof MODE_SCREEN];
  initForm?: Partial<TeacherClassItem> & Record<string, any>;
  titleCard?: ReactNode;
  extraAction?: ReactNode;
};

const ClassInfo: FC<ClassInfoProps> = ({
  form: externalForm,
  modeScreen = MODE_SCREEN.CREATE,
  initForm,
  titleCard,
  extraAction,
}) => {
  const [internalForm] = useForm();
  const form = externalForm || internalForm;
  const isDetail = modeScreen === MODE_SCREEN.DETAIL;

  const formInitialValues = useMemo(
    () =>
      isDetail && initForm
        ? getDetailFormValues(initForm)
        : { classType: CLASS_TYPE.SCHOOL, ...initForm },
    [isDetail, initForm]
  );

  useEffect(() => {
    if (isDetail && initForm) {
      form.setFieldsValue(formInitialValues);
    }
  }, [isDetail, formInitialValues, form, initForm]);

  const watchedClassType = useWatch('classType', form);
  const classType =
    watchedClassType || initForm?.classType || CLASS_TYPE.SCHOOL;
  const isTutor = classType === CLASS_TYPE.TUTOR;

  const handleClassTypeChange = (val: any) => {
    form.setFieldsValue({ classType: String(val) });
  };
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

        <div className="flex items-center gap-3">
          {extraAction && (
            <ConfigProvider componentDisabled={false}>
              {extraAction}
            </ConfigProvider>
          )}
          <FormField name="classType" className="mb-0!">
            <Segmented
              disabled={isDetail}
              value={classType}
              onChange={handleClassTypeChange}
              options={[
                {
                  label: (
                    <span className="flex items-center gap-1.5 px-2 py-1 pointer-events-none">
                      <BankOutlined />
                      <span>Lớp trường học</span>
                    </span>
                  ),
                  value: CLASS_TYPE.SCHOOL,
                },
                {
                  label: (
                    <span className="flex items-center gap-1.5 px-2 py-1 pointer-events-none">
                      <HomeOutlined />
                      <span>Lớp gia sư / Dạy kèm</span>
                    </span>
                  ),
                  value: CLASS_TYPE.TUTOR,
                },
              ]}
            />
          </FormField>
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

        {!isTutor && (
          <FormField name="classCode" label="Mã lớp học">
            <InputField placeholder="VD: MATH12-A1-2024" size="large" />
          </FormField>
        )}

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
          <FormField
            name="teachingLocation"
            label="Địa điểm dạy"
            showRequiredMark
          >
            <InputField
              placeholder="VD: Số 123 Đường Cầu Giấy, Hà Nội hoặc Online qua Zoom/Meet"
              size="large"
            />
          </FormField>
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
