import type {
  BankAccountInfo,
  HomeworkStatus,
  ReportStatus,
  ReviewSuggestionItem,
  VietQrBankOption,
} from '../types/monthlyReport.types';

export const VIETQR_BANKS: VietQrBankOption[] = [
  {
    code: 'VCB',
    shortName: 'Vietcombank',
    name: 'Ngân hàng TMCP Ngoại thương Việt Nam',
    bin: '970436',
  },
  {
    code: 'TCB',
    shortName: 'Techcombank',
    name: 'Ngân hàng TMCP Kỹ thương Việt Nam',
    bin: '970407',
  },
  {
    code: 'MB',
    shortName: 'MB Bank',
    name: 'Ngân hàng TMCP Quân đội',
    bin: '970422',
  },
  {
    code: 'BIDV',
    shortName: 'BIDV',
    name: 'Ngân hàng TMCP Đầu tư và Phát triển Việt Nam',
    bin: '970418',
  },
  {
    code: 'ICB',
    shortName: 'VietinBank',
    name: 'Ngân hàng TMCP Công thương Việt Nam',
    bin: '970415',
  },
];

export const ALGEBRA_SUGGESTIONS: ReviewSuggestionItem[] = [
  {
    id: 'alg-solid',
    label: 'Nắm chắc kiến thức',
    content:
      'Nắm vững lý thuyết Đại số và vận dụng tốt vào các bài tập cơ bản.',
  },
  {
    id: 'alg-good-ex',
    label: 'Làm bài tập tốt',
    content:
      'Làm tốt các dạng bài phương trình, hệ phương trình và biết kiểm tra lại kết quả.',
  },
  {
    id: 'alg-transform',
    label: 'Cần luyện thêm biến đổi',
    content:
      'Cần luyện tập thêm kỹ năng biến đổi biểu thức và rút gọn nhanh, chính xác hơn.',
  },
  {
    id: 'alg-sign-mistake',
    label: 'Tính toán còn nhầm dấu',
    content:
      'Tính toán đôi lúc còn nhầm dấu, cần trình bày từng bước cẩn thận hơn.',
  },
  {
    id: 'alg-fast-progress',
    label: 'Tiến bộ rõ rệt',
    content:
      'Có tinh thần học tập tích cực, tốc độ tiếp thu và làm bài tiến bộ rõ rệt trong tháng qua.',
  },
];

export const GEOMETRY_SUGGESTIONS: ReviewSuggestionItem[] = [
  {
    id: 'geo-proof',
    label: 'Tư duy chứng minh tốt',
    content:
      'Có tư duy Hình học tốt, nắm được hướng suy luận và chứng minh các bài toán cơ bản.',
  },
  {
    id: 'geo-draw-good',
    label: 'Vẽ hình cẩn thận',
    content:
      'Vẽ hình chính xác, trình bày lời giải mạch lạc và ký hiệu đầy đủ trên hình.',
  },
  {
    id: 'geo-draw-skill',
    label: 'Cần rèn kỹ năng vẽ hình',
    content:
      'Cần rèn luyện thêm kỹ năng vẽ hình và xác định đúng giả thiết, kết luận của bài toán.',
  },
  {
    id: 'geo-theorem',
    label: 'Chưa thuộc định lý',
    content:
      'Cần ôn lại và ghi nhớ kỹ các định lý, hệ quả quan trọng để áp dụng linh hoạt hơn.',
  },
  {
    id: 'geo-multi-step',
    label: 'Cần luyện bài tổng hợp',
    content:
      'Cần luyện thêm các bài toán Hình học tổng hợp có nhiều bước suy luận để nâng điểm số.',
  },
];

export interface HomeworkStatusMeta {
  value: HomeworkStatus;
  label: string;
  badgeLabel: string;
  tagColor: 'success' | 'warning' | 'error';
  badgeBg: string;
  badgeText: string;
  badgeBorder: string;
  defaultNote: string;
}

export const HOMEWORK_STATUS_META: Record<HomeworkStatus, HomeworkStatusMeta> =
  {
    COMPLETE: {
      value: 'COMPLETE',
      label: 'Làm đủ',
      badgeLabel: 'Hoàn thành đầy đủ',
      tagColor: 'success',
      badgeBg: '#ecfdf3',
      badgeText: '#067647',
      badgeBorder: '#abefc6',
      defaultNote: 'Hoàn thành đầy đủ bài tập về nhà và chuẩn bị bài mới tốt.',
    },
    INCOMPLETE: {
      value: 'INCOMPLETE',
      label: 'Làm thiếu',
      badgeLabel: 'Hoàn thành chưa đủ',
      tagColor: 'warning',
      badgeBg: '#fffaeb',
      badgeText: '#b54708',
      badgeBorder: '#fedf89',
      defaultNote:
        'Còn thiếu một số bài tập về nhà, cần hoàn thiện đầy đủ hơn trong tháng tới.',
    },
    NOT_DONE: {
      value: 'NOT_DONE',
      label: 'Chưa làm',
      badgeLabel: 'Chưa hoàn thành BTVN',
      tagColor: 'error',
      badgeBg: '#fef3f2',
      badgeText: '#b42318',
      badgeBorder: '#fecdca',
      defaultNote:
        'Chưa làm bài tập về nhà đúng hạn, kính mong phụ huynh nhắc nhở thêm.',
    },
  };

export const HOMEWORK_STATUS_OPTIONS: HomeworkStatusMeta[] = [
  HOMEWORK_STATUS_META.COMPLETE,
  HOMEWORK_STATUS_META.INCOMPLETE,
  HOMEWORK_STATUS_META.NOT_DONE,
];

export interface ReportStatusMeta {
  value: ReportStatus;
  label: string;
  tagColor: 'default' | 'processing' | 'success';
  dotColor: string;
}

export const REPORT_STATUS_META: Record<ReportStatus, ReportStatusMeta> = {
  DRAFT: {
    value: 'DRAFT',
    label: 'Bản nháp',
    tagColor: 'default',
    dotColor: '#94a3b8',
  },
  SENT: {
    value: 'SENT',
    label: 'Đã gửi',
    tagColor: 'processing',
    dotColor: '#2563eb',
  },
  PAID: {
    value: 'PAID',
    label: 'Đã đóng học phí',
    tagColor: 'success',
    dotColor: '#16a34a',
  },
};

export const MONTH_OPTIONS = [
  { value: '2026-12', label: 'Tháng 12 / 2026' },
  { value: '2026-11', label: 'Tháng 11 / 2026' },
  { value: '2026-10', label: 'Tháng 10 / 2026' },
  { value: '2026-09', label: 'Tháng 09 / 2026' },
];

export const DEFAULT_MONTH = '2026-12';

export const EMPTY_BANK_ACCOUNT: BankAccountInfo = {
  bankBin: '',
  bankShortName: '',
  accountNumber: '',
  accountName: '',
};

export const DEFAULT_SESSION_FEE = 150000;
