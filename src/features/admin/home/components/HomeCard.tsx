import { type FC, type ReactNode } from 'react';

import { cn } from '@/utils';

type HomeCardProps = {
  children: ReactNode;
  className?: string;
};

const HomeCard: FC<HomeCardProps> = ({ children, className }) => {
  return (
    <div
      className={cn(
        'rounded-xl border border-[rgba(196,198,207,0.3)] bg-white p-6 shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]',
        className
      )}
    >
      {children}
    </div>
  );
};

export default HomeCard;
