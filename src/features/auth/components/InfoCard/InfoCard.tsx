import { UserOutlined } from '@ant-design/icons';
import React from 'react';

import { type InfoCardData, MOCK_CARD } from '@/mocks/auth/infocard.mock';

interface InfoCardProps {
  className?: string;
  data?: InfoCardData;
}

const InfoCard: React.FC<InfoCardProps> = ({
  className = '',
  data = MOCK_CARD,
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
