import { Card, type CardProps } from 'antd';
import { type FC, type ReactNode } from 'react';

import { cn } from '@/utils';

export type AppCardProps = Omit<CardProps, 'hoverable'> & {
  titleCard?: ReactNode;
  header?: ReactNode;
  hoverable?: boolean;
};

const AppCard: FC<AppCardProps> = ({
  className,
  titleCard,
  header,
  hoverable = false,
  children,
  ...appCardProps
}) => {
  const cardHeader = header ?? titleCard;

  return (
    <Card
      className={cn(
        'card-base',
        hoverable && 'card-interactive cursor-pointer',
        className
      )}
      {...appCardProps}
    >
      {cardHeader && <div className="mb-2">{cardHeader}</div>}
      {children}
    </Card>
  );
};

export default AppCard;
