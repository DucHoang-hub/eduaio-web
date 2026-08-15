import { Tag, type TagProps } from 'antd';
import { type FC } from 'react';

import { cn } from '@/utils';

type AppTagSize = 'small' | 'middle' | 'large';
type AppTagShape = 'default' | 'round';

type AppTagProps = TagProps & {
  size?: AppTagSize;
  shape?: AppTagShape;
};

const sizeClass: Record<AppTagSize, string> = {
  small: 'text-xs! px-1.5! py-0 font-medium!',
  middle: 'text-xs! px-2.5! py-0.5! font-medium!',
  large: 'text-sm! px-3! py-1! font-medium!',
};

const shapeClass: Record<AppTagShape, string> = {
  default: 'rounded-md',
  round: 'rounded-full!',
};

const AppTag: FC<AppTagProps> = ({
  size = 'middle',
  shape = 'default',
  className,
  ...appTagProps
}) => {
  return (
    <Tag
      className={cn(
        sizeClass[size],
        shapeClass[shape],
        'inline-flex items-center',
        className
      )}
      {...appTagProps}
    />
  );
};

export default AppTag;
