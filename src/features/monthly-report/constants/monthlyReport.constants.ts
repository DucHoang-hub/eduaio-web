import type {
  BankAccountInfo,
  HomeworkStatus,
  MonthlyReport,
  MonthlyReportClassOption,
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
  {
    code: 'ACB',
    shortName: 'ACB',
    name: 'Ngân hàng TMCP Á Châu',
    bin: '970416',
  },
  {
    code: 'TPB',
    shortName: 'TPBank',
    name: 'Ngân hàng TMCP Tiên Phong',
    bin: '970423',
  },
  {
    code: 'VPB',
    shortName: 'VPBank',
    name: 'Ngân hàng TMCP Việt Nam Thịnh Vượng',
    bin: '970432',
  },
  {
    code: 'VBA',
    shortName: 'Agribank',
    name: 'Ngân hàng Nông nghiệp và Phát triển Nông thôn',
    bin: '970405',
  },
  {
    code: 'STB',
    shortName: 'Sacombank',
    name: 'Ngân hàng TMCP Sài Gòn Thương Tín',
    bin: '970403',
  },
  {
    code: 'VIB',
    shortName: 'VIB',
    name: 'Ngân hàng TMCP Quốc tế Việt Nam',
    bin: '970441',
  },
  {
    code: 'SHB',
    shortName: 'SHB',
    name: 'Ngân hàng TMCP Sài Gòn - Hà Nội',
    bin: '970443',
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

export const DEFAULT_TEACHER_NAME = 'Thầy Trần Minh Đức';

export const DEFAULT_TEACHER_BANK_ACCOUNT: BankAccountInfo = {
  bankBin: '970436',
  bankShortName: 'Vietcombank',
  accountNumber: '0123456789',
  accountName: 'TRAN MINH DUC',
};

export const DEFAULT_MOCK_CLASSES: MonthlyReportClassOption[] = [
  { id: 'class-math-9a', name: 'Lớp Toán 9A' },
  { id: 'class-math-8b', name: 'Lớp Toán 8B' },
];

export const DEFAULT_SESSION_FEE = 150000;

export const INITIAL_MONTHLY_REPORTS: MonthlyReport[] = [
  {
    id: 'report-2026-12-2023801',
    month: '2026-12',
    classId: 'class-math-9a',
    className: 'Lớp Toán 9A',
    studentId: '1',
    studentCode: '2023801',
    studentName: 'Nguyễn Văn An',
    parentName: 'Nguyễn Văn Hùng',
    parentPhone: '0912 345 678',
    parentEmail: 'hung.nguyen@example.com',
    teacherName: DEFAULT_TEACHER_NAME,
    algebraTags: ['alg-solid', 'alg-good-ex'],
    algebraComment:
      'Nắm vững lý thuyết Đại số và vận dụng tốt vào các bài tập cơ bản. Làm tốt các dạng bài phương trình, hệ phương trình và biết kiểm tra lại kết quả.',
    geometryTags: ['geo-proof', 'geo-draw-skill'],
    geometryComment:
      'Có tư duy Hình học tốt, nắm được hướng suy luận và chứng minh các bài toán cơ bản. Cần rèn luyện thêm kỹ năng vẽ hình và xác định đúng giả thiết, kết luận của bài toán.',
    homeworkStatus: 'COMPLETE',
    homeworkNote: 'Hoàn thành đầy đủ bài tập về nhà và chuẩn bị bài mới tốt.',
    sessionsCount: 8,
    tuitionAmount: 1200000,
    transferNote: 'HOCPHI T12 NGUYEN VAN AN',
    bankAccount: { ...DEFAULT_TEACHER_BANK_ACCOUNT },
    status: 'SENT',
    sentAt: '2026-12-20T08:30:00.000Z',
    updatedAt: '2026-12-20T08:30:00.000Z',
  },
  {
    id: 'report-2026-12-2023815',
    month: '2026-12',
    classId: 'class-math-9a',
    className: 'Lớp Toán 9A',
    studentId: '2',
    studentCode: '2023815',
    studentName: 'Lê Thị Mai',
    parentName: 'Lê Hoàng Nam',
    parentPhone: '0987 654 321',
    parentEmail: 'nam.le@example.com',
    teacherName: DEFAULT_TEACHER_NAME,
    algebraTags: ['alg-solid', 'alg-fast-progress'],
    algebraComment:
      'Nắm vững lý thuyết Đại số và vận dụng tốt vào các bài tập cơ bản. Có tinh thần học tập tích cực, tốc độ tiếp thu và làm bài tiến bộ rõ rệt trong tháng qua.',
    geometryTags: ['geo-proof', 'geo-draw-good'],
    geometryComment:
      'Có tư duy Hình học tốt, nắm được hướng suy luận và chứng minh các bài toán cơ bản. Vẽ hình chính xác, trình bày lời giải mạch lạc và ký hiệu đầy đủ trên hình.',
    homeworkStatus: 'COMPLETE',
    homeworkNote: 'Hoàn thành đầy đủ, trình bày sạch sẽ và đúng hạn.',
    sessionsCount: 8,
    tuitionAmount: 1200000,
    transferNote: 'HOCPHI T12 LE THI MAI',
    bankAccount: { ...DEFAULT_TEACHER_BANK_ACCOUNT },
    status: 'PAID',
    sentAt: '2026-12-19T10:15:00.000Z',
    paidAt: '2026-12-19T14:20:00.000Z',
    updatedAt: '2026-12-19T14:20:00.000Z',
  },
  {
    id: 'report-2026-12-2023828',
    month: '2026-12',
    classId: 'class-math-9a',
    className: 'Lớp Toán 9A',
    studentId: '3',
    studentCode: '2023828',
    studentName: 'Trần Minh Quân',
    parentName: 'Trần Quốc Bảo',
    parentPhone: '0903 456 789',
    parentEmail: 'bao.tran@example.com',
    teacherName: DEFAULT_TEACHER_NAME,
    algebraTags: ['alg-transform', 'alg-sign-mistake'],
    algebraComment:
      'Cần luyện tập thêm kỹ năng biến đổi biểu thức và rút gọn nhanh, chính xác hơn. Tính toán đôi lúc còn nhầm dấu, cần trình bày từng bước cẩn thận hơn.',
    geometryTags: ['geo-theorem'],
    geometryComment:
      'Cần ôn lại và ghi nhớ kỹ các định lý, hệ quả quan trọng để áp dụng linh hoạt hơn.',
    homeworkStatus: 'NOT_DONE',
    homeworkNote:
      'Chưa nộp bài tập về nhà 2 buổi tuần cuối tháng, nhờ phụ huynh đôn đốc thêm.',
    sessionsCount: 7,
    tuitionAmount: 1050000,
    transferNote: 'HOCPHI T12 TRAN MINH QUAN',
    bankAccount: { ...DEFAULT_TEACHER_BANK_ACCOUNT },
    status: 'DRAFT',
    updatedAt: '2026-12-20T07:45:00.000Z',
  },
  {
    id: 'report-2026-12-2023842',
    month: '2026-12',
    classId: 'class-math-9a',
    className: 'Lớp Toán 9A',
    studentId: '4',
    studentCode: '2023842',
    studentName: 'Phạm Hải Yến',
    parentName: 'Phạm Thị Lan',
    parentPhone: '0938 112 233',
    parentEmail: 'lan.pham@example.com',
    teacherName: DEFAULT_TEACHER_NAME,
    algebraTags: ['alg-solid'],
    algebraComment:
      'Nắm vững lý thuyết Đại số và vận dụng tốt vào các bài tập cơ bản.',
    geometryTags: ['geo-draw-good', 'geo-multi-step'],
    geometryComment:
      'Vẽ hình chính xác, trình bày lời giải mạch lạc và ký hiệu đầy đủ trên hình. Cần luyện thêm các bài toán Hình học tổng hợp có nhiều bước suy luận để nâng điểm số.',
    homeworkStatus: 'INCOMPLETE',
    homeworkNote: 'Thiếu 2 câu nâng cao ở phiếu tuần 3.',
    sessionsCount: 8,
    tuitionAmount: 1200000,
    transferNote: 'HOCPHI T12 PHAM HAI YEN',
    bankAccount: { ...DEFAULT_TEACHER_BANK_ACCOUNT },
    status: 'SENT',
    sentAt: '2026-12-20T09:00:00.000Z',
    updatedAt: '2026-12-20T09:00:00.000Z',
  },
  {
    id: 'report-2026-12-2023856',
    month: '2026-12',
    classId: 'class-math-9a',
    className: 'Lớp Toán 9A',
    studentId: '5',
    studentCode: '2023856',
    studentName: 'Hoàng Đức Thắng',
    parentName: 'Hoàng Minh Tuấn',
    parentPhone: '0977 889 900',
    parentEmail: 'tuan.hoang@example.com',
    teacherName: DEFAULT_TEACHER_NAME,
    algebraTags: ['alg-good-ex', 'alg-fast-progress'],
    algebraComment:
      'Làm tốt các dạng bài phương trình, hệ phương trình và biết kiểm tra lại kết quả. Có tinh thần học tập tích cực, tốc độ tiếp thu và làm bài tiến bộ rõ rệt trong tháng qua.',
    geometryTags: ['geo-proof'],
    geometryComment:
      'Có tư duy Hình học tốt, nắm được hướng suy luận và chứng minh các bài toán cơ bản.',
    homeworkStatus: 'COMPLETE',
    homeworkNote: 'Hoàn thành đầy đủ bài tập về nhà và tích cực chữa bài.',
    sessionsCount: 8,
    tuitionAmount: 1200000,
    transferNote: 'HOCPHI T12 HOANG DUC THANG',
    bankAccount: { ...DEFAULT_TEACHER_BANK_ACCOUNT },
    status: 'DRAFT',
    updatedAt: '2026-12-20T09:10:00.000Z',
  },
  {
    id: 'report-2026-11-2023801',
    month: '2026-11',
    classId: 'class-math-9a',
    className: 'Lớp Toán 9A',
    studentId: '1',
    studentCode: '2023801',
    studentName: 'Nguyễn Văn An',
    parentName: 'Nguyễn Văn Hùng',
    parentPhone: '0912 345 678',
    parentEmail: 'hung.nguyen@example.com',
    teacherName: DEFAULT_TEACHER_NAME,
    algebraTags: ['alg-solid', 'alg-sign-mistake'],
    algebraComment:
      'Nắm vững lý thuyết Đại số, tuy nhiên cần chú ý kiểm tra lại dấu khi biến đổi căn thức.',
    geometryTags: ['geo-draw-good', 'geo-proof'],
    geometryComment:
      'Vẽ hình cẩn thận, trình bày các bước chứng minh tam giác đồng dạng rõ ràng.',
    homeworkStatus: 'COMPLETE',
    homeworkNote: 'Hoàn thành đầy đủ bài tập được giao trong tháng 11.',
    sessionsCount: 8,
    tuitionAmount: 1200000,
    transferNote: 'HOCPHI T11 NGUYEN VAN AN',
    bankAccount: { ...DEFAULT_TEACHER_BANK_ACCOUNT },
    status: 'PAID',
    sentAt: '2026-11-29T10:00:00.000Z',
    paidAt: '2026-11-30T18:30:00.000Z',
    updatedAt: '2026-11-30T18:30:00.000Z',
  },
];
