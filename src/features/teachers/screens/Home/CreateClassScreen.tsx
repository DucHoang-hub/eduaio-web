/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  InfoCircleOutlined,
  RobotOutlined,
  RocketOutlined,
  SaveOutlined,
  TeamOutlined,
  UserAddOutlined,
} from '@ant-design/icons';
import { Avatar, message, Typography } from 'antd';
import { useState } from 'react';
import { useNavigate } from 'react-router';

import { instanceApi } from '@/api/base-api';
import AppButton from '@/components/AppButton/AppButton';
import AppCard from '@/components/AppCard/AppCard';
import AppPage from '@/components/AppPage/AppPage';
import { AppForm, FormAction, useForm, useWatch } from '@/components/Form';
import { useAuthStore } from '@/features/auth';
import { useTeacherClassStore } from '@/features/teachers/stores/teacherClass.store';

import AiTutor from '../../components/AiTutor';
import ClassInfo from '../../components/ClassInfo';
import StudentAccess from '../../components/StudentAccess';
import { TeacherPaths } from '../../constants';
import type { CreateClassPayload } from '../../types/teacher.types';

const { Text, Title } = Typography;

const CreateClassScreen = () => {
  const navigate = useNavigate();
  const [form] = useForm();
  const [messageApi, contextHolder] = message.useMessage();
  const classNameValue = useWatch('className', form);
  const classCodeValue = useWatch('classCode', form);
  const enableAiTutor = useWatch('enableAiTutor', form);
  const [selectedAiFeatures, setSelectedAiFeatures] = useState<string[]>([]);

  const user = useAuthStore(state => state.user);
  const addClass = useTeacherClassStore(state => state.addClass);

  const handleToggleAiFeature = (key: string) => {
    setSelectedAiFeatures(prev =>
      prev.includes(key) ? prev.filter(item => item !== key) : [...prev, key]
    );
  };

  const handleCopyCode = () => {
    const code = form.getFieldValue('classJoinCode') || 'EDUSYNC-789X';
    navigator.clipboard.writeText(code);
    messageApi.success('Đã sao chép mã lớp!');
  };

  const handleFinish = async (values: any) => {
    const payload: CreateClassPayload = {
      ...values,
      aiFeatures: selectedAiFeatures,
    };

    // Lưu vào store lớp học
    addClass({
      className: values.className || 'Toán Giải tích - 12A1',
      classCode:
        values.classCode || `MATH12-A${Math.floor(Math.random() * 9 + 1)}`,
      semester: values.semester || 'Học kỳ 2',
      academicYear: values.academicYear || '2023-2024',
      gradeLevel: values.gradeLevel || 'Khối 12',
      room: values.room || 'Phòng 402',
      teacherName: user?.fullName || 'Thầy Đức',
      targetStudents: values.targetStudents || 45,
      currentStudents: 0,
      enableAiTutor: Boolean(values.enableAiTutor),
      aiFeatures: selectedAiFeatures,
    });

    try {
      await instanceApi.post('/classes', payload);
    } catch {
      // Backend mock hoặc local fallback
    }

    messageApi.success('Tạo lớp học thành công!');
    setTimeout(() => {
      navigate(TeacherPaths.HOME);
    }, 400);
  };

  const handleSaveDraft = () => {
    messageApi.info('Đã lưu bản nháp!');
  };

  return (
    <AppPage titlePage="Thêm lớp học mới">
      {contextHolder}
      <AppForm
        form={form}
        onFinish={handleFinish}
        initialValues={{ enableAiTutor: false }}
      >
        <div className="mt-5">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(280px,1fr)]">
            <div className="space-y-6">
              <ClassInfo />
              <AiTutor
                enabled={enableAiTutor}
                selectedFeatures={selectedAiFeatures}
                onToggleFeature={handleToggleAiFeature}
              />
              <StudentAccess form={form} onCopyCode={handleCopyCode} />

              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <div className="flex items-center justify-between">
                  <Text type="secondary" className="text-sm">
                    <InfoCircleOutlined className="mr-1" />
                    Thông tin lớp học có thể được điều chỉnh bất kỳ lúc nào
                    trong phần Cài đặt lớp.
                  </Text>
                  <FormAction>
                    <AppButton
                      icon={<SaveOutlined />}
                      onClick={handleSaveDraft}
                    >
                      Lưu bản nháp
                    </AppButton>
                    <AppButton onClick={() => navigate(-1)}>Quay lại</AppButton>
                    <AppButton
                      type="primary"
                      htmlType="submit"
                      icon={<RocketOutlined />}
                      size="large"
                    >
                      Hoàn tất & Tạo lớp học
                    </AppButton>
                  </FormAction>
                </div>
              </div>
            </div>

            <div className="sticky top-6 h-fit">
              <AppCard
                titleCard={
                  <Text strong className="text-sm text-slate-600">
                    <RobotOutlined className="mr-1" /> Xem trước thẻ lớp học
                  </Text>
                }
              >
                <div className="overflow-hidden rounded-xl border border-slate-200">
                  <div className="relative bg-gradient-to-r from-blue-900 to-blue-700 px-4 py-4">
                    <Text className="text-xs text-blue-200">
                      {classCodeValue || 'MATH12-A1'}
                    </Text>
                    <Title level={4} className="mb-0! mt-1 text-white!">
                      {classNameValue || 'Toán Giải tích - 12A1'}
                    </Title>
                  </div>

                  <div className="space-y-3 bg-white p-4">
                    <div className="flex items-center gap-2">
                      <Avatar
                        size="small"
                        icon={<UserAddOutlined />}
                        className="bg-blue-100 text-blue-600"
                      />
                      <div>
                        <Text className="text-xs text-slate-400">
                          Giáo viên
                        </Text>
                        <Text className="ml-2 text-xs font-medium text-slate-700">
                          Thầy Minh
                        </Text>
                      </div>
                      <div className="ml-auto flex items-center gap-1">
                        <TeamOutlined className="text-xs text-slate-400" />
                        <Text className="text-xs text-slate-500">
                          0 / 45 học viên
                        </Text>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        <RobotOutlined
                          className={
                            enableAiTutor
                              ? 'text-emerald-600'
                              : 'text-slate-300'
                          }
                        />
                        <Text className="text-xs text-slate-500">
                          Trợ giảng AI:
                        </Text>
                        <Text
                          className={`text-xs font-medium ${enableAiTutor ? 'text-emerald-600' : 'text-slate-400'}`}
                        >
                          {enableAiTutor ? 'Đã bật' : 'Chưa bật'}
                        </Text>
                      </div>
                      <div className="flex items-center gap-1">
                        <Text className="text-xs text-slate-400">RK2</Text>
                        <Text className="text-xs text-slate-500">
                          23 - sáng
                        </Text>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-end gap-2">
                  <div className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
                  <Text type="secondary" className="text-xs">
                    Thời gian thực
                  </Text>
                </div>
              </AppCard>
            </div>
          </div>
        </div>
      </AppForm>
    </AppPage>
  );
};

export default CreateClassScreen;
