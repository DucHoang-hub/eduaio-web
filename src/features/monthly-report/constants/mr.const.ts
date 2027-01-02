import type {
  BankAccountInfo,
  HomeworkStatus,
  PaymentMethod,
  ReportStatus,
  ReviewSuggestionItem,
  VietQrBankOption,
} from '../types/mr.types';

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

export const ALGEBRA_SUGGESTION_POOL: ReviewSuggestionItem[] = [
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
    id: 'alg-fast-progress',
    label: 'Tiến bộ rõ rệt',
    content:
      'Có tinh thần học tập tích cực, tốc độ tiếp thu và làm bài tiến bộ rõ rệt trong tháng qua.',
  },
  {
    id: 'alg-logic-think',
    label: 'Tư duy biến đổi tốt',
    content:
      'Tư duy biến đổi đại số linh hoạt, biết lựa chọn cách giải ngắn gọn và hợp lý.',
  },
  {
    id: 'alg-careful-work',
    label: 'Trình bày mạch lạc',
    content:
      'Lời giải các bài toán Đại số rõ ràng, sạch đẹp và tuân thủ đúng từng bước biến đổi.',
  },
  {
    id: 'alg-active-class',
    label: 'Chủ động giải bài',
    content:
      'Chủ động đặt câu hỏi và xung phong giải các dạng bài tập mới ngay trên lớp.',
  },
  {
    id: 'alg-word-problem',
    label: 'Giải tốt toán có lời văn',
    content:
      'Phân tích đề tốt, biết lập phương trình chính xác cho các bài toán thực tế.',
  },
  {
    id: 'alg-mental-calc',
    label: 'Tính toán nhanh nhạy',
    content:
      'Kỹ năng tính nhẩm và ước lượng kết quả tốt, hoàn thành bài luyện tập đúng thời gian.',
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
    id: 'alg-condition',
    label: 'Hay quên điều kiện xác định',
    content:
      'Cần chú ý đặt và đối chiếu điều kiện xác định trước khi kết luận nghiệm của bài toán.',
  },
  {
    id: 'alg-word-setup',
    label: 'Lập phương trình còn lúng túng',
    content:
      'Cần rèn thêm kỹ năng đọc hiểu đề và chọn ẩn khi giải bài toán bằng cách lập phương trình.',
  },
  {
    id: 'alg-slow-pace',
    label: 'Tốc độ làm bài còn chậm',
    content:
      'Cần tăng cường luyện tập các dạng bài quen thuộc để cải thiện tốc độ tính toán khi kiểm tra.',
  },
  {
    id: 'alg-factoring',
    label: 'Cần ôn hằng đẳng thức',
    content:
      'Cần ôn lại các hằng đẳng thức đáng nhớ và phương pháp phân tích đa thức thành nhân tử.',
  },
  {
    id: 'alg-check-result',
    label: 'Chưa quen soát lại bài',
    content:
      'Nên hình thành thói quen thử lại nghiệm và soát lỗi tính toán sau khi hoàn thành mỗi câu.',
  },
  {
    id: 'alg-advanced-practice',
    label: 'Cần thêm bài nâng cao',
    content:
      'Đã nắm vững kiến thức cơ bản, cần thử sức thêm các bài Đại số vận dụng cao để bứt phá.',
  },
];

export const GEOMETRY_SUGGESTION_POOL: ReviewSuggestionItem[] = [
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
    id: 'geo-spatial',
    label: 'Nhận diện hình tốt',
    content:
      'Quan sát và nhận diện nhanh các tính chất, mối liên hệ giữa các yếu tố trên hình vẽ.',
  },
  {
    id: 'geo-apply-theorem',
    label: 'Vận dụng định lý linh hoạt',
    content:
      'Ghi nhớ chắc các định lý trọng tâm và biết áp dụng đúng vào từng bước chứng minh.',
  },
  {
    id: 'geo-clean-layout',
    label: 'Lập luận chặt chẽ',
    content:
      'Chuỗi suy luận Hình học logic, nêu rõ căn cứ và giả thiết ở mỗi bước giải.',
  },
  {
    id: 'geo-progress',
    label: 'Tiến bộ phần chứng minh',
    content:
      'Khả năng phân tích bài toán Hình học cải thiện rõ rệt, tự tin hơn khi làm các ý khó.',
  },
  {
    id: 'geo-aux-line',
    label: 'Biết gợi mở đường phụ',
    content:
      'Có trực giác Hình học tốt, biết kẻ thêm đường phụ hợp lý ở các bài toán vận dụng.',
  },
  {
    id: 'geo-calc-length',
    label: 'Tính góc và độ dài chuẩn',
    content:
      'Áp dụng thành thạo công thức tính số đo góc, độ dài đoạn thẳng và diện tích hình.',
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
  {
    id: 'geo-missing-reason',
    label: 'Lập luận còn thiếu căn cứ',
    content:
      'Một số bước chứng minh còn nhảy ý, cần ghi rõ lý do hoặc định lý sử dụng kèm theo.',
  },
  {
    id: 'geo-symbols',
    label: 'Cần chú ý ký hiệu hình',
    content:
      'Cần cẩn thận hơn khi ghi ký hiệu góc, đoạn thẳng và tam giác đồng dạng để tránh mất điểm.',
  },
  {
    id: 'geo-special-case',
    label: 'Hay ngộ nhận từ hình vẽ',
    content:
      'Cần tránh suy luận trực tiếp theo mắt nhìn trên hình vẽ khi chưa có chứng minh chặt chẽ.',
  },
  {
    id: 'geo-reverse-think',
    label: 'Cần tập suy luận ngược',
    content:
      'Nên rèn thói quen phân tích từ kết luận đi ngược lên giả thiết để dễ tìm hướng chứng minh.',
  },
  {
    id: 'geo-unit-check',
    label: 'Còn nhầm đơn vị đo',
    content:
      'Khi tính chu vi và diện tích cần kiểm tra thống nhất đơn vị trước khi thay số tính toán.',
  },
];

export const ALGEBRA_SUGGESTIONS: ReviewSuggestionItem[] =
  ALGEBRA_SUGGESTION_POOL;

export const GEOMETRY_SUGGESTIONS: ReviewSuggestionItem[] =
  GEOMETRY_SUGGESTION_POOL;

export interface HomeworkStatusMeta {
  value: HomeworkStatus;
  label: string;
  shortLabel: string;
  groupLabel: string;
  badgeLabel: string;
  legendLabel: string;
  tagColor: 'success' | 'warning' | 'error';
  badgeBg: string;
  badgeText: string;
  badgeBorder: string;
}

export const HOMEWORK_STATUS_META: Record<HomeworkStatus, HomeworkStatusMeta> =
  {
    COMPLETE: {
      value: 'COMPLETE',
      label: 'Hoàn thành',
      shortLabel: 'Đủ',
      groupLabel: 'Làm đủ',
      badgeLabel: 'Hoàn thành',
      legendLabel: 'Xanh: Đủ BTVN',
      tagColor: 'success',
      badgeBg: '#dcfce7',
      badgeBorder: '#16a34a',
      badgeText: '#15803d',
    },
    INCOMPLETE: {
      value: 'INCOMPLETE',
      label: 'Làm thiếu',
      shortLabel: 'Thiếu',
      groupLabel: 'Làm thiếu',
      badgeLabel: 'Làm thiếu',
      legendLabel: 'Vàng: Làm thiếu',
      tagColor: 'warning',
      badgeBg: '#fef9c3',
      badgeBorder: '#ca8a04',
      badgeText: '#a16207',
    },
    NOT_DONE: {
      value: 'NOT_DONE',
      label: 'Chưa làm',
      shortLabel: 'Chưa làm',
      groupLabel: 'Chưa làm',
      badgeLabel: 'Chưa làm',
      legendLabel: 'Đỏ: Chưa làm',
      tagColor: 'error',
      badgeBg: '#fee2e2',
      badgeBorder: '#dc2626',
      badgeText: '#b91c1c',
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
  tagColor: 'default' | 'processing' | 'warning' | 'success';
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
  PENDING_VERIFY: {
    value: 'PENDING_VERIFY',
    label: 'Chờ xác nhận',
    tagColor: 'warning',
    dotColor: '#d97706',
  },
  PAID: {
    value: 'PAID',
    label: 'Đã đóng học phí',
    tagColor: 'success',
    dotColor: '#16a34a',
  },
};

export const PAYMENT_METHOD_META: Record<
  PaymentMethod,
  { value: PaymentMethod; label: string; shortLabel: string }
> = {
  TRANSFER: {
    value: 'TRANSFER',
    label: 'Chuyển khoản VietQR',
    shortLabel: 'Chuyển khoản',
  },
  CASH: {
    value: 'CASH',
    label: 'Tiền mặt',
    shortLabel: 'Tiền mặt',
  },
};

const toMonthValue = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  return `${year}-${month}`;
};

const toMonthLabel = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  return `Tháng ${month} / ${year}`;
};

const buildDynamicMonthOptions = (
  monthsBack = 4,
  monthsAhead = 2
): Array<{ value: string; label: string }> => {
  const now = new Date();
  const options: Array<{ value: string; label: string }> = [];

  for (let offset = monthsAhead; offset >= -monthsBack; offset -= 1) {
    const d = new Date(now.getFullYear(), now.getMonth() + offset, 1);
    options.push({
      value: toMonthValue(d),
      label: toMonthLabel(d),
    });
  }

  return options;
};

export const MONTH_OPTIONS = buildDynamicMonthOptions(4, 2);

export const DEFAULT_MONTH = toMonthValue(new Date());

export const WEEKDAY_LABELS = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];

export const EMPTY_BANK_ACCOUNT: BankAccountInfo = {
  bankBin: '',
  bankShortName: '',
  accountNumber: '',
  accountName: '',
};

export const DEFAULT_SESSION_FEE = 150000;
