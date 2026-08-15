import { type FC, type ReactNode } from 'react';

type InfoItemProps = {
  label: string;
  value: ReactNode;
};

const InfoItem: FC<InfoItemProps> = ({ label, value }) => {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-gray-500 text-sm">{label}</span>
      <span className="font-medium">{value || '---'}</span>
    </div>
  );
};

export default InfoItem;
