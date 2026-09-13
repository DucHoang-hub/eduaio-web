import { type FC } from 'react';

import { cn } from '@/utils';

type ProgressBarProps = {
  value: number;
  color?: string;
  className?: string;
};

const ProgressBar: FC<ProgressBarProps> = ({
  value,
  color = '#002045',
  className,
}) => {
  return (
    <div
      className={cn(
        'h-2 w-full overflow-hidden rounded-full bg-[#EBEEF0]',
        className
      )}
    >
      <div
        className="h-full rounded-full"
        style={{
          width: `${Math.min(100, Math.max(0, value))}%`,
          backgroundColor: color,
        }}
      />
    </div>
  );
};

export default ProgressBar;
