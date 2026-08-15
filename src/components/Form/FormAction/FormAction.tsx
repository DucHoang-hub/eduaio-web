import { type ComponentProps, type FC, type ReactNode } from 'react';

import { cn } from '@/utils';

type FormActionProps = ComponentProps<'section'> & {
  children: ReactNode;
};

const FormAction: FC<FormActionProps> = ({
  children,
  className,
  ...formActionProps
}) => {
  return (
    <section
      {...formActionProps}
      className={cn('flex items-center justify-end gap-3', className)}
    >
      {children}
    </section>
  );
};

export default FormAction;
