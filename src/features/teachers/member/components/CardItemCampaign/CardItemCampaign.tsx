import { type FC } from 'react';

import { cn } from '@/utils';

import type { CardTheme } from '../../types/member.types';

type CardItemCampaign = {
  title: string;
  value: string;
  description?: string;
  theme: CardTheme;
  className?: string;
};

const CardItemCampaign: FC<CardItemCampaign> = ({
  title,
  value,
  description,
  theme,
  className,
}) => {
  return (
    <div
      className={cn(
        'rounded-lg p-4 border flex flex-col gap-1',
        theme.card,
        className
      )}
    >
      <p className={cn('text-xs', theme.title)}>{title}</p>

      <h2 className={cn('font-bold text-lg', theme.value)}>{value}</h2>

      {description && (
        <p className={cn('text-xs', theme.description ?? theme.title)}>
          {description}
        </p>
      )}
    </div>
  );
};

export default CardItemCampaign;
