export interface InfoCardData {
  id?: string | number;
  name: string;
  role: string;
  avatarUrl?: string;
  content: string;
}

export const MOCK_CARD: InfoCardData = {
  id: 1,
  name: 'TS. Nguyễn Văn A',
  role: 'Trưởng khoa Công nghệ Thông tin',
  avatarUrl:
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
  content:
    '“EduSync AI đã giúp chúng tôi tối ưu hóa 40% thời gian chấm bài và tương tác với sinh viên.”',
};
