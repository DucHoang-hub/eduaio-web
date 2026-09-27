import { Card, type CardProps } from 'antd';
import { type FC, type ReactNode, useContext } from 'react';
import type { AnyObjectSchema } from 'yup';

import { cn } from '@/utils';

import { FormContext } from '../Form/FormContext/FormContext';

export type AppCardProps = CardProps & {
  titleCard?: ReactNode;
  schema?: AnyObjectSchema;
};

const AppCard: FC<AppCardProps> = ({
  className,
  titleCard,
  children,
  schema,
  ...appCardProps
}) => {
  const formContext = useContext(FormContext);
  return (
    <Card className={cn('card-base', className)} {...appCardProps}>
      <div className="text-lg font-semibold">{titleCard}</div>
      <FormContext value={{ ...formContext, schema }}>{children}</FormContext>
    </Card>
  );
};

export default AppCard;
