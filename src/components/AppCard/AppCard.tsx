import { Card, type CardProps } from 'antd';
import { type FC, type ReactNode } from 'react';

import { cn } from '@/utils';

export type AppCardProps = CardProps & {
  titleCard?: ReactNode;
};

const AppCard: FC<AppCardProps> = ({
  className,
  titleCard,
  children,
  ...appCardProps
}) => {
  return (
    <Card className={cn('card-base', className)} {...appCardProps}>
      {titleCard && (
        <div className="mb-4 text-lg font-semibold">{titleCard}</div>
      )}
      {children}
    </Card>
  );
};

export default AppCard;
