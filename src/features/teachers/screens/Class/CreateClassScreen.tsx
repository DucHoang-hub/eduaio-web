/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  BookOutlined,
  CopyOutlined,
  FileAddOutlined,
  FileTextOutlined,
  InboxOutlined,
  InfoCircleOutlined,
  MailOutlined,
  PlusOutlined,
  RobotOutlined,
  RocketOutlined,
  SafetyCertificateOutlined,
  SaveOutlined,
  ScheduleOutlined,
  TeamOutlined,
  UploadOutlined,
  UserAddOutlined,
} from '@ant-design/icons';
import {
  Avatar,
  Col,
  Divider,
  message,
  Row,
  Tooltip,
  Typography,
  Upload,
} from 'antd';
import { useState } from 'react';
import { useNavigate } from 'react-router';

import AppButton from '@/components/AppButton/AppButton';
import AppCard from '@/components/AppCard/AppCard';
import AppPage from '@/components/AppPage/AppPage';
import AppTag from '@/components/AppTag/AppTag';
import {
  AppForm,
  FormAction,
  FormField,
  InputField,
  SelectField,
  SwitchField,
  TextAreaField,
  useForm,
  useWatch,
} from '@/components/Form';

import type { CreateClassPayload } from '../../types/class.types';

const { Text, Title } = Typography;
const { Dragger } = Upload;

const semesterOptions = [
  { label: 'Học kỳ 1', value: 'HK1' },
  { label: 'Học kỳ 2', value: 'HK2' },
  { label: 'Cả năm', value: 'FULL_YEAR' },
];

const academicYearOptions = [
  { label: '2023 - 2024', value: '2023-2024' },
  { label: '2024 - 2025', value: '2024-2025' },
  { label: '2025 - 2026', value: '2025-2026' },
];

const organizationTypeOptions = [
  { label: 'Trực tiếp', value: 'OFFLINE' },
  { label: 'Trực tuyến (Online)', value: 'ONLINE' },
  { label: 'Học kết hợp (Hybrid Blended)', value: 'HYBRID' },
];

const gradeLevelOptions = [
  { label: 'Khối 10', value: '10' },
  { label: 'Khối 11', value: '11' },
  { label: 'Khối 12', value: '12' },
];

const aiFeatures = [
  {
    key: 'ai_qna',
    icon: <BookOutlined className="text-xl text-blue-600" />,
    title: 'Giải đáp theo đề cương',
    desc: 'Gợi ý cách tư duy dựa trên sách giáo khoa đã duyệt, không cho đáp án sẵn.',
  },
  {
    key: 'ai_grading',
    icon: <SafetyCertificateOutlined className="text-xl text-emerald-600" />,
    title: 'Hỗ trợ chấm & Nhận xét',
    desc: 'Tự động chấm trắc nghiệm & đề xuất nhận xét tiết kiệm thời gian cho giáo viên.',
  },
  {
    key: 'ai_reminder',
    icon: <ScheduleOutlined className="text-xl text-amber-600" />,
    title: 'Nhắc nhở nộp thông minh',
    desc: 'Gửi tin nhắn riêng nhắc học sinh chưa nộp bài trước 8 giờ deadline.',
  },
  {
    key: 'ai_summary',
    icon: <FileTextOutlined className="text-xl text-purple-600" />,
    title: 'Tóm tắt nội dung bài giảng',
    desc: 'Tự động tạo tóm tắt nội dung bài giảng giúp học sinh ôn tập hiệu quả.',
  },
];

const CreateClassScreen = () => {
  const navigate = useNavigate();
  const [form] = useForm();
  const [messageApi, contextHolder] = message.useMessage();

  const classNameValue = useWatch('className', form);
  const classCodeValue = useWatch('classCode', form);
  const semesterValue = useWatch('semester', form);
  const roomValue = useWatch('room', form);
  const organizationTypeValue = useWatch('organizationType', form);
  const enableAiTutor = useWatch('enableAiTutor', form);

  const [selectedAiFeatures, setSelectedAiFeatures] = useState<string[]>([]);

  const handleToggleAiFeature = (key: string) => {
    setSelectedAiFeatures(prev =>
      prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key]
    );
  };

  const handleCopyCode = () => {
    const code = form.getFieldValue('classJoinCode') || 'EDUSYNC-789X';
    navigator.clipboard.writeText(code);
    messageApi.success('Đã sao chép mã lớp!');
  };

  const handleFinish = (values: any) => {
    const payload: CreateClassPayload = {
      ...values,
      aiFeatures: selectedAiFeatures,
    };
    // TODO: Gọi API tạo lớp học
    // createClass(payload).then(() => navigate(TeacherPaths.CLASS));
    console.log('Create class payload:', payload);
    messageApi.success('Tạo lớp học thành công!');
  };

  const handleSaveDraft = () => {
    const values = form.getFieldsValue(true);
    console.log('Draft saved:', values);
    messageApi.info('Đã lưu bản nháp!');
  };

  const getOrganizationLabel = (value: string) =>
    organizationTypeOptions.find(o => o.value === value)?.label ?? '';

  const getSemesterLabel = (value: string) =>
    semesterOptions.find(o => o.value === value)?.label ?? '';

  return (
    <AppPage titlePage="Thêm lớp học mới">
      {contextHolder}
      <AppForm
        form={form}
        onFinish={handleFinish}
        initialValues={{
          enableAiTutor: false,
        }}
      >
        <div className="mt-5">
          <Row gutter={[24, 24]}>
            <Col xs={24} lg={16}>
              <div className="space-y-6">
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
                    Định danh môn học, khối chuyên ban và phân phối thời khóa
                    biểu
                  </Text>

                  <FormField
                    name="className"
                    label={
                      <span>
                        Tên lớp học <span className="text-red-500">*</span>
                      </span>
                    }
                    rules={[
                      {
                        required: true,
                        message: 'Vui lòng nhập tên lớp học',
                      },
                    ]}
                  >
                    <InputField
                      placeholder="VD: Toán học Giải tích - 12A1"
                      size="large"
                    />
                  </FormField>

                  <Divider className="my-4!" />

                  <Row gutter={16}>
                    <Col xs={24} md={8}>
                      <FormField name="classCode" label="Mã lớp học">
                        <InputField
                          prefix={
                            <span className="text-slate-400 font-mono">#</span>
                          }
                          placeholder="MATH12-A1-2024"
                          size="large"
                        />
                      </FormField>
                    </Col>
                    <Col xs={24} md={8}>
                      <FormField name="semester" label="Học kỳ">
                        <SelectField
                          options={semesterOptions}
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
                        <InputField
                          placeholder="VD: Phòng B.204"
                          size="large"
                        />
                      </FormField>
                    </Col>
                    <Col xs={24} md={8}>
                      <FormField
                        name="organizationType"
                        label="Hình thức tổ chức"
                      >
                        <SelectField
                          options={organizationTypeOptions}
                          size="large"
                          placeholder="Chọn hình thức"
                        />
                      </FormField>
                    </Col>
                  </Row>

                  <Divider className="my-4!" />

                  <FormField
                    name="description"
                    label="Mô tả môn học & yêu cầu đầu ra"
                  >
                    <TextAreaField
                      rows={4}
                      placeholder="Chương trình Giải tích 12 chuyên sâu: Ứng dụng đạo hàm khảo sát hàm số, Nguyên hàm - Tích phân và ứng dụng thực tế..."
                      showCount
                      maxLength={500}
                    />
                  </FormField>
                </AppCard>

                <AppCard
                  titleCard={
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-lg font-semibold text-slate-800">
                          2. Thiết lập Trợ giảng AI EduSync 24/7
                        </span>
                        <AppTag color="gold" size="small" shape="round">
                          <SafetyCertificateOutlined /> Bản quyền
                        </AppTag>
                      </div>
                      <FormField
                        name="enableAiTutor"
                        valuePropName="checked"
                        className="mb-0!"
                      >
                        <SwitchField />
                      </FormField>
                    </div>
                  }
                >
                  <Text type="secondary" className="mb-4 block text-sm">
                    Tự động học hỏi đáp, định hướng phương pháp giải và hỗ trợ
                    giáo viên chấm bài
                  </Text>

                  {/* AI Feature Cards */}
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {aiFeatures.map(feature => {
                      const isSelected = selectedAiFeatures.includes(
                        feature.key
                      );
                      return (
                        <div
                          key={feature.key}
                          onClick={() =>
                            enableAiTutor && handleToggleAiFeature(feature.key)
                          }
                          className={`cursor-pointer rounded-xl border-2 p-4 transition-all duration-200 ${
                            !enableAiTutor
                              ? 'cursor-not-allowed border-slate-100 bg-slate-50 opacity-50'
                              : isSelected
                                ? 'border-blue-500 bg-blue-50 shadow-sm'
                                : 'border-slate-200 bg-white hover:border-blue-300 hover:shadow-sm'
                          }`}
                        >
                          <div className="mb-2 flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white shadow-sm">
                              {feature.icon}
                            </div>
                            <span className="text-sm font-semibold text-slate-700">
                              {feature.title}
                            </span>
                          </div>
                          <p className="text-xs leading-relaxed text-slate-500">
                            {feature.desc}
                          </p>
                        </div>
                      );
                    })}
                  </div>

                  {/* Upload tài liệu */}
                  <Divider className="my-4!" />
                  <div>
                    <div className="mb-2 flex items-center gap-2">
                      <FileAddOutlined className="text-slate-500" />
                      <Text strong className="text-sm text-slate-700">
                        Tài liệu mẫu tích hợp sẵn vào bộ AI
                      </Text>
                      <AppTag color="default" size="small">
                        2 tệp đã đính kèm
                      </AppTag>
                    </div>

                    <FormField name="documents" className="mt-3">
                      <Upload.Dragger
                        multiple
                        beforeUpload={() => false}
                        accept=".pdf,.doc,.docx,.pptx"
                        disabled={!enableAiTutor}
                      >
                        <p className="text-slate-400">
                          <UploadOutlined className="text-2xl" />
                        </p>
                        <p className="text-sm text-slate-500">
                          Kéo thả hoặc click để upload thêm tài liệu
                        </p>
                        <p className="text-xs text-slate-400">
                          PDF, DOCX, PPTX (Tối đa 50MB)
                        </p>
                      </Upload.Dragger>
                    </FormField>
                  </div>
                </AppCard>

                <AppCard
                  titleCard={
                    <div className="flex items-center gap-2">
                      <span className="text-lg font-semibold text-slate-800">
                        3. Học viên & Phương thức tham gia
                      </span>
                    </div>
                  }
                >
                  <Text type="secondary" className="mb-4 block text-sm">
                    Thêm trực tiếp bằng tài khoản hoặc chia sẻ mã QR / Đường
                    link mời lớp
                  </Text>

                  <Divider className="my-4!" />

                  <Row gutter={24}>
                    <Col xs={24} md={12}>
                      <div className="mb-3">
                        <Text
                          strong
                          className="text-sm uppercase text-slate-500"
                        >
                          Tải file danh sách (Excel / CSV)
                        </Text>
                      </div>
                      <FormField name="studentListFile">
                        <Dragger
                          beforeUpload={() => false}
                          accept=".xlsx,.xls,.csv"
                          maxCount={1}
                        >
                          <p className="text-slate-300">
                            <InboxOutlined className="text-4xl" />
                          </p>
                          <p className="text-sm font-medium text-slate-600">
                            Kéo & thả file danh sách vào đây
                          </p>
                          <p className="mt-1 text-xs text-slate-400">
                            Hỗ trợ định dạng .xlsx, .xls, .csv (Tối đa 10MB)
                          </p>
                        </Dragger>
                      </FormField>
                      <AppButton
                        type="default"
                        icon={<UploadOutlined />}
                        className="mt-3"
                        block
                      >
                        Chọn tệp từ máy tính
                      </AppButton>
                    </Col>

                    <Col xs={24} md={12}>
                      <div className="mb-3">
                        <Text
                          strong
                          className="text-sm uppercase text-slate-500"
                        >
                          Mã lớp tham gia trực tiếp
                        </Text>
                      </div>
                      <Text type="secondary" className="mb-3 block text-xs">
                        Cung cấp mã để cho học sinh nhập trên ứng dụng điện
                        thoại hoặc web học sinh.
                      </Text>

                      <div className="flex items-center justify-center rounded-xl border-2 border-dashed border-slate-200 bg-slate-50 p-6">
                        <div className="text-center">
                          <Title
                            level={3}
                            className="mb-1! font-mono tracking-widest text-slate-700"
                          >
                            {form.getFieldValue('classJoinCode') ||
                              'EDUSYNC-789X'}
                          </Title>
                          <Tooltip title="Sao chép mã">
                            <AppButton
                              type="text"
                              size="small"
                              icon={<CopyOutlined />}
                              onClick={handleCopyCode}
                            >
                              Sao chép
                            </AppButton>
                          </Tooltip>
                        </div>
                      </div>

                      <Divider className="my-4!" />

                      <Text strong className="text-sm uppercase text-slate-500">
                        Thêm nhanh qua Email / Mã học sinh
                      </Text>

                      <div className="mt-2 flex gap-2">
                        <FormField name="inviteEmail" className="flex-1">
                          <InputField
                            placeholder="nhap.email@truong.edu.vn..."
                            prefix={<MailOutlined className="text-slate-400" />}
                          />
                        </FormField>
                        <AppButton icon={<PlusOutlined />} type="primary">
                          Thêm
                        </AppButton>
                      </div>

                      <div className="mt-2 flex items-center gap-1">
                        <InfoCircleOutlined className="text-slate-400 text-xs" />
                        <Text type="secondary" className="text-xs">
                          Đã kết nối cơ sở dữ liệu học sinh Khối 12 niên khóa
                          2023-2024
                        </Text>
                      </div>
                    </Col>
                  </Row>
                </AppCard>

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
                      <AppButton onClick={() => navigate(-1)}>
                        Quay lại
                      </AppButton>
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
            </Col>

            <Col xs={24} lg={8}>
              <div className="sticky top-6 space-y-5">
                <AppCard
                  titleCard={
                    <Text strong className="text-sm text-slate-600">
                      <RobotOutlined className="mr-1" /> Xem trước thẻ lớp học
                    </Text>
                  }
                >
                  <div className="overflow-hidden rounded-xl border border-slate-200">
                    <div className="relative bg-gradient-to-r from-blue-900 to-blue-700 px-4 py-4">
                      <AppTag
                        color="blue"
                        size="small"
                        className="absolute right-3 top-3"
                      >
                        Lớp học tiêu chuẩn
                      </AppTag>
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
                          <TeamOutlined className="text-slate-400 text-xs" />
                          <Text className="text-xs text-slate-500">
                            0 / 45 học viên
                          </Text>
                        </div>
                      </div>

                      <Divider className="my-2!" />

                      <div className="space-y-2 text-xs">
                        <div className="flex items-start gap-2">
                          <ScheduleOutlined className="mt-0.5 text-slate-400" />
                          <Text className="text-slate-600">
                            {getSemesterLabel(semesterValue) || 'Học kỳ 2'} •
                            Thứ Hai & Thứ Năm
                          </Text>
                        </div>
                        <div className="flex items-start gap-2">
                          <BookOutlined className="mt-0.5 text-slate-400" />
                          <Text className="text-slate-600">
                            {roomValue || 'Phòng B.204'} •{' '}
                            {getOrganizationLabel(organizationTypeValue) ||
                              'Trực tiếp & LMSI'}
                          </Text>
                        </div>
                      </div>

                      <Divider className="my-2!" />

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
            </Col>
          </Row>
        </div>
      </AppForm>
    </AppPage>
  );
};

export default CreateClassScreen;
