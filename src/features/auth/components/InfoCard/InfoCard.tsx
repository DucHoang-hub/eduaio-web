import { UserOutlined } from '@ant-design/icons';
import React from 'react';

export interface InfoCardData {
  id?: string | number;
  name: string;
  role: string;
  avatarUrl?: string;
  content: string;
}

const DEFAULT_INFO_CARD: InfoCardData = {
  id: 1,
  name: 'TS. Nguyễn Văn A',
  role: 'Trưởng khoa Công nghệ Thông tin',
  avatarUrl:
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
  content:
    '“EduSync AI đã giúp chúng tôi tối ưu hóa 40% thời gian chấm bài và tương tác với sinh viên.”',
};

interface InfoCardProps {
  className?: string;
  data?: InfoCardData;
}

const InfoCard: React.FC<InfoCardProps> = ({
  className = '',
  data = DEFAULT_INFO_CARD,
}) => {
  if (!data) return null;

  return (
    <div className={`rounded-xl bg-white/10 p-4 backdrop-blur-sm ${className}`}>
      <div className="flex items-center gap-3">
        {data.avatarUrl ? (
          <img
            src={data.avatarUrl}
            alt={data.name}
            className="h-10 w-10 rounded-full border border-white/20 object-cover"
          />
        ) : (
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/20 text-white">
            <UserOutlined />
          </div>
        )}
        <div>
          <div className="text-sm font-semibold text-white">{data.name}</div>
          <div className="text-xs text-slate-300">{data.role}</div>
        </div>
      </div>
      <p className="mt-3 text-xs leading-relaxed italic text-slate-300">
        {data.content}
      </p>
    </div>
  );
};

export default InfoCard;
