export type KanbanPreviewColumn = {
  key: 'TODO' | 'DOING' | 'DONE';
  title: string;
  tagColor: string;
  sampleTitle: string;
  sampleDescription: string;
};

export const KANBAN_PREVIEW_COLUMNS: KanbanPreviewColumn[] = [
  {
    key: 'TODO',
    title: 'Cần làm (TODO)',
    tagColor: 'default',
    sampleTitle: 'Lập kế hoạch mục tiêu tuần',
    sampleDescription:
      'Danh sách công việc sẽ được đồng bộ theo từng Board ở Phase 2.',
  },
  {
    key: 'DOING',
    title: 'Đang thực hiện (DOING)',
    tagColor: 'processing',
    sampleTitle: 'Theo dõi tiến độ ưu tiên',
    sampleDescription:
      'Hỗ trợ kéo thả, Swimlanes và cảnh báo quá tải trong các phiên tiếp theo.',
  },
  {
    key: 'DONE',
    title: 'Hoàn thành (DONE)',
    tagColor: 'success',
    sampleTitle: 'Khởi tạo không gian làm việc',
    sampleDescription:
      'Đã cấu hình chế độ hiển thị và không gian Board làm việc.',
  },
];
