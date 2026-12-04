import {
  BookOutlined,
  CheckCircleFilled,
  DownloadOutlined,
  EditOutlined,
  EllipsisOutlined,
  FileTextOutlined,
  PaperClipOutlined,
  SendOutlined,
  SmileOutlined,
  ThunderboltFilled,
} from '@ant-design/icons';
import { Input } from 'antd';
import { useState } from 'react';

import AppButton from '@/components/AppButton/AppButton';
import AppCard from '@/components/AppCard/AppCard';
import AppPage from '@/components/AppPage/AppPage';
import AppTag from '@/components/AppTag/AppTag';

type Question = {
  name: string;
  className: string;
  time: string;
  question: string;
  status: 'Chưa trả lời' | 'Đã trả lời' | 'Bản thảo AI';
  initials: string;
  avatarClass: string;
};

const questions: Question[] = [
  {
    name: 'Nguyễn Văn Lam',
    className: 'Toán học 10A · 15 phút trước',
    time: '15:30',
    question: 'Làm thế nào để tính đạo hàm của hàm số hợp?',
    status: 'Chưa trả lời',
    initials: 'NL',
    avatarClass: 'bg-blue-100 text-blue-900',
  },
  {
    name: 'Trần Thị Hoa',
    className: 'Vật lý 11B · 1 giờ trước',
    time: '14:30',
    question: 'Giải thích về định luật bảo toàn động lượng',
    status: 'Bản thảo AI',
    initials: 'TH',
    avatarClass: 'bg-slate-100 text-slate-600',
  },
  {
    name: 'Quốc Duy',
    className: 'GDCD 7C · 4 giờ trước',
    time: '11:20',
    question: 'Lịch kiểm tra 15 phút',
    status: 'Đã trả lời',
    initials: 'QD',
    avatarClass: 'bg-slate-200 text-slate-600',
  },
];

const statusColor: Record<Question['status'], string> = {
  'Chưa trả lời': 'red',
  'Bản thảo AI': 'green',
  'Đã trả lời': 'default',
};

const ChatbotScreen = () => {
  const [selectedQuestion, setSelectedQuestion] = useState(questions[0]);
  const [message, setMessage] = useState('');

  const handleSend = () => {
    setMessage('');
  };

  return (
    <AppPage titlePage="Hỏi đáp" hiddenBackPage>
      <div className="mt-4 space-y-4">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-600">
              Tổng quan hôm nay là gì
            </p>
            <div className="mt-2 flex gap-2">
              <AppTag color="red" size="middle">
                12 <span className="ml-1 text-[10px]">Chưa trả lời</span>
              </AppTag>
              <AppTag color="green" size="middle">
                5 <span className="ml-1 text-[10px]">Bản thảo AI</span>
              </AppTag>
            </div>
          </div>
          <div className="flex flex-wrap gap-1 rounded-lg bg-slate-100 p-1">
            {['Tất cả', 'Toán học 10A', 'Vật lý 11B', 'Hóa học 12C'].map(
              (filter, index) => (
                <AppButton
                  key={filter}
                  type={index === 0 ? 'primary' : 'text'}
                  size="small"
                >
                  {filter}
                </AppButton>
              )
            )}
          </div>
        </div>

        <div className="grid min-h-[520px] grid-cols-1 gap-4 xl:grid-cols-[minmax(260px,0.8fr)_minmax(0,1.55fr)]">
          <AppCard
            className="overflow-hidden p-0!"
            titleCard={
              <div className="flex items-center justify-between px-4 pt-4">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-600">
                  Danh sách câu hỏi
                </h2>
                <AppButton
                  type="text"
                  size="small"
                  icon={<EllipsisOutlined />}
                  aria-label="Tùy chọn"
                />
              </div>
            }
          >
            <div className="space-y-2 px-3 pb-3">
              {questions.map(question => (
                <button
                  key={question.name}
                  type="button"
                  onClick={() => setSelectedQuestion(question)}
                  className={`w-full rounded-lg p-3 text-left transition ${selectedQuestion.name === question.name ? 'border border-blue-900 bg-white shadow-sm' : 'bg-slate-50 hover:bg-slate-100'}`}
                >
                  <div className="flex items-start gap-2">
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[9px] font-semibold ${question.avatarClass}`}
                    >
                      {question.initials}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <p className="truncate text-xs font-semibold text-slate-700">
                          {question.name}
                        </p>
                        <AppTag
                          color={statusColor[question.status]}
                          size="small"
                        >
                          {question.status}
                        </AppTag>
                      </div>
                      <p className="mt-0.5 text-[10px] text-slate-400">
                        {question.className}
                      </p>
                      <p className="mt-3 line-clamp-2 text-xs leading-5 text-slate-600">
                        {question.question}
                      </p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </AppCard>

          <AppCard
            className="flex min-h-[520px] flex-col p-0!"
            bodyStyle={{ padding: 0 }}
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-100 text-xs font-semibold text-blue-900">
                  {selectedQuestion.initials}
                </span>
                <div>
                  <p className="text-xs font-semibold text-slate-800">
                    {selectedQuestion.name}
                  </p>
                  <p className="text-[10px] text-slate-500">
                    {selectedQuestion.className.replace(
                      '· 15 phút trước',
                      '· Đang trực tuyến'
                    )}
                  </p>
                </div>
              </div>
              <AppButton
                type="text"
                icon={<EllipsisOutlined />}
                aria-label="Tùy chọn hội thoại"
              />
            </div>

            <div className="flex flex-1 flex-col gap-3 p-4">
              <div className="max-w-[90%] rounded-lg bg-slate-100 p-3 text-xs leading-5 text-slate-700">
                Thầy ơi, em vẫn chưa hiểu rõ quy tắc tính đạo hàm của các hàm
                lượng giác phức hợp ạ. Thầy có thể giải thích giúp em không ạ?
                <div className="mt-3 flex items-center justify-between rounded border border-slate-200 bg-white p-2 text-[10px] text-slate-500">
                  <span>
                    <FileTextOutlined className="mr-1" />{' '}
                    Screenshot_Math_Ex45.png
                    <br />
                    <span className="ml-4">2.4 MB · Ảnh bài tập</span>
                  </span>
                  <DownloadOutlined />
                </div>
              </div>
              <span className="text-[10px] text-slate-500">
                {selectedQuestion.time}
              </span>

              <div className="mt-1 rounded-lg border border-slate-300 bg-white p-3">
                <div className="flex items-center justify-between border-b border-slate-200 pb-2 text-[10px] font-semibold uppercase text-slate-500">
                  <span>
                    <ThunderboltFilled className="mr-1 text-blue-700" /> Gợi ý
                    từ Eduso AI
                  </span>
                  <AppTag color="blue" size="small">
                    Làm mới
                  </AppTag>
                </div>
                <p className="mt-3 text-xs italic leading-5 text-slate-600">
                  “Chào Lam, về quy tắc tích cho hàm lượng giác như y =
                  sin(u(x)), em hãy nhớ công thức y&apos; = cos(u) * u&apos;.
                  Trong ví dụ trang 45, u(x) = x² + 1, nên u&apos;(x) = 2x. Do
                  đó y&apos; = cos(x² + 1) * 2x. Em thử áp dụng cho câu b xem
                  sao nhé?”
                </p>
                <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                  <AppButton type="primary" block icon={<CheckCircleFilled />}>
                    Sử dụng bản thảo này
                  </AppButton>
                  <AppButton icon={<EditOutlined />}>Chỉnh sửa</AppButton>
                </div>
              </div>
            </div>

            <div className="border-t border-slate-200 p-3">
              <div className="flex items-end gap-2">
                <Input.TextArea
                  value={message}
                  onChange={event => setMessage(event.target.value)}
                  placeholder="Nhập câu trả lời của bạn..."
                  autoSize={{ minRows: 2, maxRows: 4 }}
                  className="resize-none!"
                />
                <div className="flex items-center justify-between">
                  <div className="flex gap-3 px-2 text-slate-500">
                    <PaperClipOutlined />
                    <SmileOutlined />
                  </div>
                  <AppButton
                    type="primary"
                    shape="circle"
                    icon={<SendOutlined />}
                    onClick={handleSend}
                    aria-label="Gửi trả lời"
                  />
                </div>
              </div>
            </div>
          </AppCard>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          <AppCard
            className="flex items-center gap-3"
            bodyStyle={{ padding: 12 }}
          >
            <div className="flex h-8 w-8 items-center justify-center rounded bg-blue-100 text-blue-800">
              <BookOutlined />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium text-slate-700">
                Giáo án chương 2
              </p>
              <p className="text-[10px] text-slate-400">Tài liệu tham khảo</p>
            </div>
            <EditOutlined className="text-slate-500" />
          </AppCard>
          <AppCard bodyStyle={{ padding: 12 }}>
            <div className="flex justify-between text-xs">
              <span>Tỉ lệ phản hồi</span>
              <strong className="text-emerald-700">85%</strong>
            </div>
            <div className="mt-2 h-1 rounded-full bg-slate-200">
              <div className="h-1 w-[85%] rounded-full bg-emerald-500" />
            </div>
            <p className="mt-2 text-[10px] text-slate-400">
              Cập nhật qua 24/28 câu hỏi tuần này
            </p>
          </AppCard>
          <AppCard bodyStyle={{ padding: 12 }}>
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded bg-red-100 text-red-500">
                !
              </div>
              <div>
                <p className="text-xs font-medium text-slate-700">
                  3 câu hỏi khẩn cấp
                </p>
                <p className="text-[10px] text-slate-400">
                  Đã quá thời hạn phản hồi
                </p>
              </div>
            </div>
          </AppCard>
        </div>
      </div>
    </AppPage>
  );
};

export default ChatbotScreen;
