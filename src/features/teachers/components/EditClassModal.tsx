import {
  BankOutlined,
  HomeOutlined,
  LockOutlined,
  SaveOutlined,
} from '@ant-design/icons';
import { useQueryClient } from '@tanstack/react-query';
import { message, Segmented, Tooltip } from 'antd';
import { type FC, useEffect, useMemo, useState } from 'react';

import AppButton from '@/components/AppButton/AppButton';
import AppModal from '@/components/AppModal/AppModal';
import {
  AppForm,
  FormField,
  InputField,
  SelectField,
  TextAreaField,
  useForm,
  useWatch,
} from '@/components/Form';

import {
  CLASS_FORMAT_TYPE,
  CLASS_FORMAT_TYPE_OPTIONS,
  CLASS_TYPE,
  getGradeLevelOptions,
  MAX_LENGTH_200,
  SCHOOL_LEVEL_OPTIONS,
  SEMESTER,
  SEMESTER_OPTIONS,
  TEACHING_LOCATION_TYPE,
  TUTOR_FORMAT_TYPE_OPTIONS,
} from '../constants/teacher.constants';
import {
  formatGradeLevel,
  formatSchoolLevel,
  formatSemester,
} from '../helpers/teacher.helpers';
import { classCreateSchema } from '../schemas/teacher.schemas';
import { useGetClassYears, useUpdateClass } from '../services/teacher.services';
import {
  type TeacherClassItem,
  useTeacherClassStore,
} from '../stores/teacherClass.store';

export type EditClassModalProps = {
  open: boolean;
  currentClass: TeacherClassItem;
  onCancel: () => void;
};

const getOptionValue = (
  value: string | undefined,
  options: { label: string; value: string }[]
) =>
  options.find(option => option.value === value || option.label === value)
    ?.value ?? value;

const EditClassModal: FC<EditClassModalProps> = ({
  open,
  currentClass,
  onCancel,
}) => {
  const [form] = useForm();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const queryClient = useQueryClient();

  const updateClass = useTeacherClassStore(state => state.updateClass);
  const { mutateAsync: updateClassMutation } = useUpdateClass();
  const { data: academicYears, isLoading: isYearsLoading } = useGetClassYears();

  const watchedSchoolLevel = useWatch('schoolLevel', form);
  const watchedOrgType = useWatch('organizationType', form);
  const watchedClassType = useWatch('classType', form);

  const classType =
    watchedClassType || currentClass.classType || CLASS_TYPE.SCHOOL;
  const isTutor = classType === CLASS_TYPE.TUTOR;

  const schoolLevel = watchedSchoolLevel || currentClass.schoolLevel;
  const organizationType = watchedOrgType;

  const shouldShowRoom =
    !isTutor &&
    (organizationType === CLASS_FORMAT_TYPE.OFFLINE ||
      organizationType === CLASS_FORMAT_TYPE.HYBRID);
  const shouldShowTutorLocation =
    isTutor && organizationType === CLASS_FORMAT_TYPE.OFFLINE;

  const gradeLevelOptions = useMemo(
    () => getGradeLevelOptions(schoolLevel),
    [schoolLevel]
  );

  // Đồng bộ giá trị khởi tạo từ currentClass
  useEffect(() => {
    if (open && currentClass) {
      const gradeRaw = currentClass.gradeLevel?.replace(/^(khối|lớp)\s*/i, '');
      const gradeNumber = Number(gradeRaw);
      const inferredSchoolLevel =
        gradeNumber >= 1 && gradeNumber <= 5
          ? 'C1'
          : gradeNumber >= 6 && gradeNumber <= 9
            ? 'C2'
            : gradeNumber >= 10 && gradeNumber <= 12
              ? 'C3'
              : undefined;

      const normalizedSchoolLevel = getOptionValue(
        currentClass.schoolLevel
          ? formatSchoolLevel(currentClass.schoolLevel)
          : undefined,
        SCHOOL_LEVEL_OPTIONS
      );

      const resolvedSchoolLevel =
        SCHOOL_LEVEL_OPTIONS.find(
          option => option.value === normalizedSchoolLevel
        )?.value ??
        inferredSchoolLevel ??
        normalizedSchoolLevel;

      const isCurrentTutor =
        (currentClass.classType || CLASS_TYPE.SCHOOL) === CLASS_TYPE.TUTOR;
      const normalizedOrgType = getOptionValue(
        currentClass.organizationType,
        CLASS_FORMAT_TYPE_OPTIONS
      );
      const resolvedOrgType = isCurrentTutor
        ? normalizedOrgType === CLASS_FORMAT_TYPE.ONLINE ||
          currentClass.teachingLocationType === TEACHING_LOCATION_TYPE.ONLINE
          ? CLASS_FORMAT_TYPE.ONLINE
          : CLASS_FORMAT_TYPE.OFFLINE
        : normalizedOrgType;

      form.setFieldsValue({
        className: currentClass.className,
        classCode: currentClass.classCode,
        classType: currentClass.classType || CLASS_TYPE.SCHOOL,
        semester: getOptionValue(
          currentClass.semester
            ? formatSemester(currentClass.semester)
            : undefined,
          SEMESTER_OPTIONS
        ),
        academicYear: currentClass.academicYear,
        schoolLevel: resolvedSchoolLevel,
        gradeLevel: gradeRaw,
        organizationType: resolvedOrgType,
        room: currentClass.room,
        teachingLocation:
          isCurrentTutor && resolvedOrgType === CLASS_FORMAT_TYPE.ONLINE
            ? undefined
            : currentClass.teachingLocation ||
              currentClass.locationAddress ||
              currentClass.room,
        description: currentClass.description,
      });
    }
  }, [open, currentClass, form]);

  const handleSchoolLevelChange = () => {
    form.setFieldValue('gradeLevel', undefined);
  };

  const handleClassTypeChange = (val: string | number) => {
    const newType = String(val);
    if (newType === CLASS_TYPE.TUTOR) {
      const currentOrgType = form.getFieldValue('organizationType');
      const nextOrgType =
        currentOrgType === CLASS_FORMAT_TYPE.HYBRID
          ? undefined
          : currentOrgType;
      form.setFieldsValue({
        classType: newType,
        classCode: undefined,
        semester: undefined,
        academicYear: undefined,
        room: undefined,
        organizationType: nextOrgType,
        teachingLocation:
          nextOrgType === CLASS_FORMAT_TYPE.OFFLINE
            ? form.getFieldValue('teachingLocation') ||
              currentClass.teachingLocation ||
              currentClass.locationAddress ||
              currentClass.room ||
              ''
            : undefined,
      });
    } else {
      form.setFieldsValue({
        classType: newType,
        teachingLocation: undefined,
      });
    }
    form.setFields([
      { name: 'classCode', errors: [] },
      { name: 'semester', errors: [] },
      { name: 'academicYear', errors: [] },
      { name: 'room', errors: [] },
      { name: 'organizationType', errors: [] },
      { name: 'teachingLocation', errors: [] },
    ]);
  };

  const handleOrganizationTypeChange = (val: string) => {
    if (isTutor && val === CLASS_FORMAT_TYPE.ONLINE) {
      form.setFields([
        { name: 'teachingLocation', value: undefined, errors: [] },
      ]);
    }
    if (!isTutor && val === CLASS_FORMAT_TYPE.ONLINE) {
      form.setFields([{ name: 'room', value: undefined, errors: [] }]);
    }
  };

  const handleSubmit = async () => {
    try {
      setIsSubmitting(true);
      const values = await form.validateFields();

      const formattedSemester = values.semester
        ? formatSemester(values.semester)
        : currentClass.semester;
      const formattedGrade = values.gradeLevel
        ? formatGradeLevel(values.gradeLevel)
        : currentClass.gradeLevel;

      const isSubmittingTutor =
        (values.classType || classType) === CLASS_TYPE.TUTOR;
      const isSubmittingTutorOnline =
        isSubmittingTutor &&
        values.organizationType === CLASS_FORMAT_TYPE.ONLINE;
      const currentYear = new Date().getFullYear();
      const defaultAcademicYear =
        academicYears?.[0]?.value || `${currentYear}-${currentYear + 1}`;

      const updatePayload = {
        className: values.className,
        classType: (values.classType ||
          classType) as TeacherClassItem['classType'],
        classCode: isSubmittingTutor ? '' : values.classCode,
        semester: isSubmittingTutor ? '' : formattedSemester,
        academicYear: isSubmittingTutor
          ? ''
          : values.academicYear || currentClass.academicYear,
        schoolLevel: values.schoolLevel,
        gradeLevel: formattedGrade,
        organizationType: values.organizationType,
        room: isSubmittingTutor ? undefined : values.room,
        teachingLocation:
          isSubmittingTutor && !isSubmittingTutorOnline
            ? values.teachingLocation
            : undefined,
        locationAddress:
          isSubmittingTutor && !isSubmittingTutorOnline
            ? values.teachingLocation
            : undefined,
        description: values.description,
      };

      try {
        await updateClassMutation({
          id: currentClass.id,
          ...updatePayload,
          semester: isSubmittingTutor
            ? currentClass.semester || formatSemester(SEMESTER.FULL_YEAR)
            : formattedSemester,
          academicYear: isSubmittingTutor
            ? currentClass.academicYear || defaultAcademicYear
            : values.academicYear || currentClass.academicYear,
        });
      } catch {
        // Backend mock hoặc local fallback
      }

      queryClient.setQueryData<TeacherClassItem[]>(
        ['getClassesApi'],
        (prev: TeacherClassItem[] | undefined) => {
          if (!prev) return prev;
          return prev.map((item: TeacherClassItem) =>
            String(item.id) === String(currentClass.id)
              ? { ...item, ...updatePayload }
              : item
          );
        }
      );

      updateClass(currentClass.id, updatePayload);

      message.success('Cập nhật thông tin lớp học thành công!');
      onCancel();
    } catch {
      message.error('Vui lòng kiểm tra lại các trường bắt buộc!');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AppModal
      title={
        <div className="flex items-center gap-2 text-base font-semibold text-slate-800">
          <span>Chỉnh sửa thông tin lớp học</span>
          <span className="text-xs px-2 py-0.5 rounded bg-blue-50 text-blue-600 font-normal">
            {currentClass.className}
          </span>
        </div>
      }
      open={open}
      onCancel={onCancel}
      destroyOnClose
      width={820}
      footer={
        <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
          <AppButton onClick={onCancel}>Hủy</AppButton>
          <AppButton
            type="primary"
            icon={<SaveOutlined />}
            loading={isSubmitting}
            onClick={handleSubmit}
          >
            Lưu thay đổi
          </AppButton>
        </div>
      }
    >
      <div className="py-2">
        <AppForm form={form} schema={classCreateSchema} layout="vertical">
          <div className="mb-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 border-b border-slate-100">
            <FormField name="classType" className="mb-0!">
              <Segmented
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

          {/* Grid các trường hiện có trong thông tin lớp học */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <FormField
              name="className"
              label={isTutor ? 'Tên học sinh' : 'Tên lớp học'}
              showRequiredMark
            >
              <InputField
                placeholder={
                  isTutor
                    ? 'VD: Nguyễn Văn Nam'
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

            {!isTutor && (
              <>
                <FormField name="semester" label="Học kỳ" showRequiredMark>
                  <SelectField
                    options={SEMESTER_OPTIONS}
                    size="large"
                    placeholder="Chọn học kỳ"
                  />
                </FormField>

                <FormField
                  name="academicYear"
                  label={
                    <span className="flex items-center gap-1.5">
                      <span>Niên khóa</span>
                      <Tooltip title="Niên khóa cố định theo năm học của lớp, không thể thay đổi">
                        <LockOutlined className="text-amber-500 text-xs" />
                      </Tooltip>
                    </span>
                  }
                  showRequiredMark
                >
                  <SelectField
                    disabled
                    options={academicYears}
                    size="large"
                    placeholder="Chọn niên khóa"
                    loading={isYearsLoading}
                  />
                </FormField>
              </>
            )}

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

            {/* Hình thức học / tổ chức */}
            <FormField
              name="organizationType"
              label={isTutor ? 'Hình thức học' : 'Hình thức tổ chức'}
              showRequiredMark
            >
              <SelectField
                options={
                  isTutor
                    ? TUTOR_FORMAT_TYPE_OPTIONS
                    : CLASS_FORMAT_TYPE_OPTIONS
                }
                size="large"
                placeholder={isTutor ? 'Chọn hình thức học' : 'Chọn hình thức'}
                onChange={handleOrganizationTypeChange}
              />
            </FormField>

            {!isTutor && shouldShowRoom && (
              <FormField name="room" label="Phòng học" showRequiredMark>
                <InputField placeholder="VD: Phòng B.204" size="large" />
              </FormField>
            )}

            {shouldShowTutorLocation && (
              <FormField
                name="teachingLocation"
                label="Địa điểm dạy"
                showRequiredMark
                className="md:col-span-2"
              >
                <InputField
                  placeholder="VD: Số 123 Đường Cầu Giấy, Hà Nội"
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
              className="md:col-span-2 lg:col-span-3"
            >
              <TextAreaField
                maxLength={MAX_LENGTH_200}
                placeholder="Nhập mô tả môn học..."
              />
            </FormField>
          </div>
        </AppForm>
      </div>
    </AppModal>
  );
};

export default EditClassModal;
