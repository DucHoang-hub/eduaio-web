import {
  BookOutlined,
  FileAddOutlined,
  FileTextOutlined,
  SafetyCertificateOutlined,
  ScheduleOutlined,
  UploadOutlined,
} from '@ant-design/icons';
import { Divider, Typography, Upload } from 'antd';

import AppCard from '@/components/AppCard/AppCard';
import AppTag from '@/components/AppTag/AppTag';
import { FormField, SwitchField } from '@/components/Form';

const { Text } = Typography;
const { Dragger } = Upload;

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

type AiTutorProps = {
  enabled: boolean;
  selectedFeatures: string[];
  onToggleFeature: (key: string) => void;
};

const AiTutor = ({
  enabled,
  selectedFeatures,
  onToggleFeature,
}: AiTutorProps) => (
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
      Tự động học hỏi đáp, định hướng phương pháp giải và hỗ trợ giáo viên chấm
      bài
    </Text>

    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {aiFeatures.map(feature => {
        const isSelected = selectedFeatures.includes(feature.key);
        return (
          <div
            key={feature.key}
            onClick={() => enabled && onToggleFeature(feature.key)}
            className={`cursor-pointer rounded-xl border-2 p-4 transition-all duration-200 ${
              !enabled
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
        <Dragger
          multiple
          beforeUpload={() => false}
          accept=".pdf,.doc,.docx,.pptx"
          disabled={!enabled}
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
        </Dragger>
      </FormField>
    </div>
  </AppCard>
);

export default AiTutor;
