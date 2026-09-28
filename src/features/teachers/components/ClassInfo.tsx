/* eslint-disable @typescript-eslint/no-explicit-any */
import './ClassInfo.css';

import { BookOutlined } from '@ant-design/icons';
import { Descriptions, type FormInstance, Typography } from 'antd';
import { type FC, type ReactNode, useMemo } from 'react';

import AppCard from '@/components/AppCard/AppCard';
import AppTag from '@/components/AppTag/AppTag';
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
  formatOrganizationType,
  formatSchoolLevel,
  formatSemester,
} from '../helpers/teacher.helpers';
import { classCreateSchema } from '../schemas/teacher.schemas';
import { useGetClassYears } from '../services/teacher.services';
import type { TeacherClassItem } from '../stores/teacherClass.store';

const { Text } = Typography;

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
  titleCard = '1. Thông tin chung về Lớp học',
}) => {
  const [internalForm] = useForm();
  const form = externalForm || internalForm;
  const isDetail = modeScreen === MODE_SCREEN.DETAIL;

  const organizationType = useWatch('organizationType', form);
  const schoolLevel = useWatch('schoolLevel', form);
  const { data: academicYears, isLoading: isYearsLoading } = useGetClassYears();

  const shouldShowRoom =
    organizationType === CLASS_FORMAT_TYPE.OFFLINE ||
    organizationType === CLASS_FORMAT_TYPE.HYBRID;

  const gradeLevelOptions = getGradeLevelOptions(schoolLevel);

  const handleSchoolLevelChange = () => {
    form.setFieldValue('gradeLevel', undefined);
  };

  // Build clean read-only items for Detail mode (omits empty/undefined fields)
  const detailItems = useMemo(() => {
    if (!isDetail || !initForm) return [];

    const items: {
      key: string;
      label: string;
      children: ReactNode;
      span?: number;
    }[] = [];

    if (initForm.className) {
      items.push({
        key: 'className',
        label: 'Tên lớp học',
        children: (
          <span className="font-semibold text-slate-800">
            {initForm.className}
          </span>
        ),
      });
    }

    if (initForm.classCode) {
      items.push({
        key: 'classCode',
        label: 'Mã lớp',
        children: (
          <AppTag color="blue" size="small">
            #{initForm.classCode}
          </AppTag>
        ),
      });
    }

    if (initForm.teacherName) {
      items.push({
        key: 'teacherName',
        label: 'Giáo viên phụ trách',
        children: <span>{initForm.teacherName}</span>,
      });
    }

    if (initForm.academicYear) {
      items.push({
        key: 'academicYear',
        label: 'Niên khóa',
        children: <span>{initForm.academicYear}</span>,
      });
    }

    if (initForm.semester) {
      items.push({
        key: 'semester',
        label: 'Học kỳ',
        children: <span>{formatSemester(initForm.semester)}</span>,
      });
    }

    if (initForm.gradeLevel) {
      items.push({
        key: 'gradeLevel',
        label: 'Khối lớp',
        children: <span>{formatGradeLevel(initForm.gradeLevel)}</span>,
      });
    }

    if (initForm.schoolLevel) {
      items.push({
        key: 'schoolLevel',
        label: 'Cấp học',
        children: <span>{formatSchoolLevel(initForm.schoolLevel)}</span>,
      });
    }

    if (initForm.room) {
      items.push({
        key: 'room',
        label: 'Phòng học',
        children: <span>{initForm.room}</span>,
      });
    }

    if (initForm.organizationType) {
      items.push({
        key: 'organizationType',
        label: 'Hình thức',
        children: (
          <span>{formatOrganizationType(initForm.organizationType)}</span>
        ),
      });
    }

    if (initForm.targetStudents || initForm.currentStudents !== undefined) {
      items.push({
        key: 'students',
        label: 'Sĩ số',
        children: (
          <span>
            <strong className="text-blue-700">
              {initForm.currentStudents ?? 0}
            </strong>
            {initForm.targetStudents ? ` / ${initForm.targetStudents}` : ''} học
            sinh
          </span>
        ),
      });
    }

    if (initForm.enableAiTutor !== undefined) {
      items.push({
        key: 'aiTutor',
        label: 'Trợ giảng AI',
        children: initForm.enableAiTutor ? (
          <AppTag color="success" size="small">
            Đã kích hoạt
          </AppTag>
        ) : (
          <AppTag color="default" size="small">
            Chưa kích hoạt
          </AppTag>
        ),
      });
    }

    if (initForm.scheduleTime) {
      items.push({
        key: 'scheduleTime',
        label: 'Lịch học',
        children: <span>{initForm.scheduleTime}</span>,
      });
    }

    if (initForm.description) {
      items.push({
        key: 'description',
        label: 'Mô tả & yêu cầu',
        span: 3,
        children: (
          <span className="text-slate-600 whitespace-pre-wrap">
            {initForm.description}
          </span>
        ),
      });
    }

    return items;
  }, [isDetail, initForm]);

  // Detail View: Compact, clean, read-only view with no empty fields
  if (isDetail) {
    return (
      <AppCard
        className="class-info-detail-card"
        titleCard={
          <div className="class-info-detail-header">
            <div className="class-info-detail-header-left">
              <BookOutlined className="text-blue-600" />
              <span>{titleCard || 'Thông tin chung về Lớp học'}</span>
            </div>
            {initForm?.classCode && (
              <AppTag color="blue" size="small">
                #{initForm.classCode}
              </AppTag>
            )}
          </div>
        }
      >
        <Descriptions
          items={detailItems}
          column={{ xs: 1, sm: 2, md: 3, lg: 3 }}
          size="middle"
          className="class-info-descriptions"
        />
      </AppCard>
    );
  }

  // Create / Edit View: AppForm with clean inputs and validations
  return (
    <AppForm
      form={form}
      schema={classCreateSchema}
      initialValues={initForm}
      className="card-base class-info-form-card"
    >
      <div className="class-info-header">
        <div className="class-info-title">{titleCard}</div>
        <Text type="secondary" className="class-info-subtitle">
          Định danh môn học, khối chuyên ban và phân phối thời khóa biểu
        </Text>
      </div>

      <div className="class-info-grid">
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
          className="field-full"
        >
          <TextAreaField maxLength={MAX_LENGTH_200} />
        </FormField>
      </div>
    </AppForm>
  );
};

export default ClassInfo;
