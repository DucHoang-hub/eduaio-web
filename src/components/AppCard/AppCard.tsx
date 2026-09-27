import { Card, type CardProps } from 'antd';
import { type FC, type ReactNode, useContext } from 'react';
import type { AnyObjectSchema } from 'yup';

import { cn } from '@/utils';

import { FormContext } from '../Form/FormContext/FormContext';

export type AppCardProps = CardProps & {
  titleCard?: ReactNode;
  header?: ReactNode;
  schema?: AnyObjectSchema;
};

const AppCard: FC<AppCardProps> = ({
  className,
  titleCard,
  header,
  children,
  schema,
  ...appCardProps
}) => {
  const cardHeader = titleCard ?? header;
  const formContext = useContext(FormContext);

  const renderHeader = () => {
    if (!cardHeader) return null;

    if (typeof cardHeader === 'string') {
      return <span>{cardHeader}</span>;
    }

    return cardHeader;
  };

  return (
    <Card className={cn('card-base', className)} {...appCardProps}>
      {cardHeader && (
        <div className="mb-3 text-base font-bold text-slate-800">
          {renderHeader()}
        </div>
      )}
      <FormContext value={{ ...formContext, schema }}>{children}</FormContext>
    </Card>
  );
};

export default AppCard;
