import { type FC, type ReactNode } from 'react';

type AppHeaderCardProps = { title: ReactNode };

const AppHeaderCard: FC<AppHeaderCardProps> = ({ title }) => {
  return (
    <div className="flex items-center justify-between gap-3">
      <div className="flex items-center gap-3">{title}</div>
    </div>
  );
};

export default AppHeaderCard;
