/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  InfoCircleOutlined,
  RobotOutlined,
  RocketOutlined,
  SaveOutlined,
} from '@ant-design/icons';
import { useQueryClient } from '@tanstack/react-query';
import { message, Typography } from 'antd';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';

import { instanceApi } from '@/api/base-api';
import AppButton from '@/components/AppButton/AppButton';
import AppCard from '@/components/AppCard/AppCard';
import AppPage from '@/components/AppPage/AppPage';
import { FormAction, useForm, useWatch } from '@/components/Form';
import { useAuthStore } from '@/features/auth';
import TeacherClassCard from '@/features/teachers/components/TeacherClassCard';
import {
  CLASS_FORMAT_TYPE,
  CLASS_TYPE,
  SEMESTER,
} from '@/features/teachers/constants/teacher.constants';
import {
  formatGradeLevel,
  formatSemester,
  getStudentApiErrorMessage,
} from '@/features/teachers/helpers/teacher.helpers';
import { useTeacherClassStore } from '@/features/teachers/stores/teacherClass.store';

import { importClassStudentsApi } from '../../api/teacher.api';
import AiTutor from '../../components/AiTutor';
import ClassInfo from '../../components/ClassInfo';
import StudentAccess from '../../components/StudentAccess';
import { TeacherPaths } from '../../constants';
import { useGetClassYears } from '../../services/teacher.services';
import type { CreateClassPayload } from '../../types/teacher.types';

const { Text } = Typography;

const getErrorMessage = (error: any, isTutor = false): string => {
  if (!error) return 'Tạo lớp học thất bại, vui lòng thử lại!';

  // FastAPI detail array (HTTP 422 validation errors)
  const detail = error.detail || error.response?.data?.detail;
  if (Array.isArray(detail) && detail.length > 0) {
    const firstErr = detail[0];
    const fieldName = Array.isArray(firstErr.loc)
      ? firstErr.loc[firstErr.loc.length - 1]
      : '';
    const fieldMap: Record<string, string> = {
      class_name: isTutor ? 'Tên học sinh' : 'Tên lớp học',
      class_code: 'Mã lớp học',
      room: 'Phòng học',
      school_level: 'Cấp học',
      grade_level: 'Khối lớp',
      academic_year: 'Niên khóa',
      semester: 'Học kỳ',
      organization_type: isTutor ? 'Hình thức học' : 'Hình thức tổ chức',
      teaching_location: 'Địa điểm dạy',
      description: 'Mô tả lớp học',
    };
    const translatedField = fieldMap[fieldName] || fieldName;
    if (firstErr.type === 'missing') {
      return `Trường "${translatedField}" là bắt buộc!`;
    }
    return firstErr.msg
      ? `Lỗi dữ liệu: ${firstErr.msg}`
      : 'Dữ liệu không hợp lệ!';
  }

  // FastAPI detail string
  if (typeof detail === 'string') {
    return detail.replace(/^Value error,\s*/i, '');
  }

  // Thông báo lỗi từ message hoặc error field
  const msg = error.message || error.response?.data?.message || error.error;
  if (typeof msg === 'string') {
    return msg;
  }

  return 'Không thể kết nối đến máy chủ hoặc máy chủ gặp lỗi!';
};

const CreateClassScreen = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [form] = useForm();
  const [messageApi, contextHolder] = message.useMessage();
  const classTypeValue = useWatch('classType', form);
  const classNameValue = useWatch('className', form);
  const classCodeValue = useWatch('classCode', form);
  const semesterValue = useWatch('semester', form);
  const academicYearValue = useWatch('academicYear', form);
  const gradeLevelValue = useWatch('gradeLevel', form);
  const organizationTypeValue = useWatch('organizationType', form);
  const roomValue = useWatch('room', form);
  const teachingLocationValue = useWatch('teachingLocation', form);
  const teachingLocationTypeValue = useWatch('teachingLocationType', form);
  const locationAddressValue = useWatch('locationAddress', form);
  const enableAiTutor = useWatch('enableAiTutor', form);
  const isTutor = classTypeValue === CLASS_TYPE.TUTOR;
  const [selectedAiFeatures, setSelectedAiFeatures] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const user = useAuthStore(state => state.user);
  const { addClass, selectClass } = useTeacherClassStore();
  const { data: academicYears } = useGetClassYears();

  useEffect(() => {
    form.setFieldsValue({
      classType: CLASS_TYPE.SCHOOL,
      enableAiTutor: false,
    });
  }, [form]);

  const handleToggleAiFeature = (key: string) => {
    setSelectedAiFeatures(prev =>
      prev.includes(key) ? prev.filter(item => item !== key) : [...prev, key]
    );
  };

  const handleCopyCode = () => {
    const code = form.getFieldValue('classJoinCode');
    navigator.clipboard.writeText(code);
    messageApi.success('Đã sao chép mã lớp!');
  };

  const handleFinish = async (values: any) => {
    const formattedSemester = formatSemester(values.semester);
    const formattedGrade = formatGradeLevel(values.gradeLevel);
    const resolvedClassType =
      values.classType || form.getFieldValue('classType') || CLASS_TYPE.SCHOOL;
    const isTutorClass = resolvedClassType === CLASS_TYPE.TUTOR;
    const isTutorOnline =
      isTutorClass && values.organizationType === CLASS_FORMAT_TYPE.ONLINE;
    const currentYear = new Date().getFullYear();
    const defaultAcademicYear =
      academicYears?.[0]?.value || `${currentYear}-${currentYear + 1}`;

    const classCode =
      (values.classCode || '').trim() ||
      (isTutorClass
        ? `TUTOR-${Date.now().toString().slice(-6)}`
        : `CLS-${Date.now().toString().slice(-6)}`);

    const uploadedItem = isTutorClass ? undefined : values.studentListFile?.[0];
    const studentListRawFile: File | undefined =
      uploadedItem?.originFileObj instanceof File
        ? uploadedItem.originFileObj
        : uploadedItem instanceof File
          ? uploadedItem
          : undefined;

    const payload: CreateClassPayload = {
      ...values,
      classType: resolvedClassType,
      classCode,
      semester: isTutorClass
        ? formatSemester(SEMESTER.FULL_YEAR)
        : formattedSemester,
      academicYear: isTutorClass ? defaultAcademicYear : values.academicYear,
      gradeLevel: formattedGrade,
      organizationType: values.organizationType || CLASS_FORMAT_TYPE.OFFLINE,
      room: isTutorClass ? undefined : values.room,
      teachingLocation:
        isTutorClass && !isTutorOnline ? values.teachingLocation : undefined,
      locationAddress:
        isTutorClass && !isTutorOnline ? values.teachingLocation : undefined,
      aiFeatures: selectedAiFeatures,
      studentListFile: [],
    };

    setIsSubmitting(true);
    try {
      const res = await instanceApi.post('/classes', payload);
      const resData = (res?.data as any)?.data ?? res?.data;

      let importedStudentsCount = 0;
      if (studentListRawFile && resData?.id) {
        try {
          const importRes = await importClassStudentsApi(
            resData.id,
            studentListRawFile
          );
          importedStudentsCount = importRes.data?.data?.totalStudents ?? 0;
        } catch (importErr) {
          messageApi.warning(
            `Đã tạo lớp học nhưng nhập danh sách học sinh thất bại: ${getStudentApiErrorMessage(importErr)}`
          );
        }
      }

      const createdClass = addClass({
        id: resData?.id ? String(resData.id) : `class-${Date.now()}`,
        classType: resData?.classType || values.classType || CLASS_TYPE.SCHOOL,
        className: resData?.className || values.className,
        classCode: resData?.classCode || (isTutorClass ? '' : classCode),
        semester: isTutorClass ? undefined : formattedSemester,
        academicYear: isTutorClass ? undefined : values.academicYear,
        gradeLevel: formattedGrade,
        schoolLevel: values.schoolLevel,
        room: isTutorClass ? undefined : values.room,
        organizationType:
          resData?.organizationType ||
          values.organizationType ||
          CLASS_FORMAT_TYPE.OFFLINE,
        teachingLocation:
          isTutorClass && !isTutorOnline ? values.teachingLocation : undefined,
        teachingLocationType: values.teachingLocationType,
        locationAddress:
          isTutorClass && !isTutorOnline ? values.teachingLocation : undefined,
        description: values.description,
        teacherName: resData?.teacherName || user?.fullName,
        targetStudents: values.targetStudents || (isTutorClass ? 5 : 45),
        currentStudents: importedStudentsCount,
        enableAiTutor: Boolean(values.enableAiTutor),
        aiFeatures: selectedAiFeatures,
      });

      selectClass(createdClass.id);
      queryClient.invalidateQueries({ queryKey: ['getClassesApi'] });
      queryClient.invalidateQueries({ queryKey: ['getClassStudentsApi'] });

      messageApi.success(
        importedStudentsCount > 0
          ? `Tạo lớp học và nhập ${importedStudentsCount} học sinh thành công!`
          : 'Tạo lớp học thành công!'
      );
      setTimeout(() => {
        navigate(TeacherPaths.HOME);
      }, 400);
    } catch (err: any) {
      const errMsg = getErrorMessage(err, isTutorClass);
      messageApi.error(errMsg);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      await handleFinish(values);
    } catch {
      messageApi.error('Vui lòng kiểm tra lại các trường thông tin bắt buộc!');
    }
  };

  const handleSaveDraft = () => {
    messageApi.info('Đã lưu bản nháp!');
  };

  const teacherName = user?.fullName;
  return (
    <AppPage titlePage="Thêm lớp học mới">
      {contextHolder}
      <div className="my-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(320px,1fr)]">
          <div>
            <ClassInfo form={form} />
            <AiTutor
              form={form}
              enabled={enableAiTutor}
              selectedFeatures={selectedAiFeatures}
              onToggleFeature={handleToggleAiFeature}
            />
            {!isTutor && (
              <StudentAccess form={form} onCopyCode={handleCopyCode} />
            )}

            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <div className="flex items-center justify-between gap-4">
                <Text type="secondary" className="text-sm">
                  <InfoCircleOutlined className="mr-1" />
                  Thông tin lớp học có thể được điều chỉnh bất kỳ lúc nào trong
                  phần Cài đặt lớp.
                </Text>
                <FormAction>
                  <AppButton icon={<SaveOutlined />} onClick={handleSaveDraft}>
                    Lưu bản nháp
                  </AppButton>
                  <AppButton onClick={() => navigate(-1)}>Quay lại</AppButton>
                  <AppButton
                    type="primary"
                    icon={<RocketOutlined />}
                    size="large"
                    loading={isSubmitting}
                    onClick={handleSubmit}
                  >
                    Hoàn tất & Tạo lớp học
                  </AppButton>
                </FormAction>
              </div>
            </div>
          </div>

          <AppCard
            titleCard={
              <Text strong className="text-sm text-slate-600">
                <RobotOutlined className="mr-1" /> Xem trước thẻ lớp học
              </Text>
            }
            className="h-fit"
            styles={{ body: { padding: '24px' } }}
          >
            <TeacherClassCard
              isPreview
              classItem={{
                id: 'preview',
                classType: classTypeValue || CLASS_TYPE.SCHOOL,
                className: classNameValue,
                classCode:
                  classTypeValue === CLASS_TYPE.TUTOR ? '' : classCodeValue,
                semester: isTutor ? '' : semesterValue,
                academicYear: isTutor ? '' : academicYearValue,
                gradeLevel: gradeLevelValue,
                organizationType: organizationTypeValue,
                room: roomValue,
                teachingLocation:
                  isTutor && organizationTypeValue === CLASS_FORMAT_TYPE.ONLINE
                    ? undefined
                    : teachingLocationValue,
                teachingLocationType: teachingLocationTypeValue,
                locationAddress:
                  isTutor && organizationTypeValue === CLASS_FORMAT_TYPE.ONLINE
                    ? undefined
                    : teachingLocationValue || locationAddressValue,
                teacherName: teacherName,
                targetStudents: 0,
                currentStudents: 0,
                enableAiTutor: Boolean(enableAiTutor),
                aiFeatures: selectedAiFeatures,
                bgGradient: 'from-blue-900 to-blue-700',
              }}
              onDelete={() => {
                form.resetFields();
                form.setFieldsValue({
                  classType: CLASS_TYPE.SCHOOL,
                  enableAiTutor: false,
                });
                setSelectedAiFeatures([]);
                messageApi.info('Đã xóa thông tin xem trước và làm mới form!');
              }}
            />
          </AppCard>
        </div>
      </div>
    </AppPage>
  );
};

export default CreateClassScreen;
