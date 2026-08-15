import { Form, type FormItemProps } from 'antd';
import { type FC, type ReactNode, useMemo } from 'react';

import { useAppForm } from '@/components/Form';
import { createYupRule } from '@/schemas/common';
import { cn } from '@/utils';

type FormFieldProps = FormItemProps & {
  children: ReactNode;
};

const FormField: FC<FormFieldProps> = ({
  children,
  rules,
  name,
  layout = 'vertical',
  className,
  ...propsFormField
}) => {
  const { schema, form } = useAppForm();

  const mergedRules = useMemo(() => {
    if (!schema || !form || !name) {
      return rules;
    }

    return [createYupRule(schema, form, String(name)), ...(rules ?? [])];
  }, [schema, form, name, rules]);

  return (
    <Form.Item
      {...propsFormField}
      name={name}
      rules={mergedRules}
      layout={layout}
      className={cn('mb-0!', className)}
    >
      {children}
    </Form.Item>
  );
};

export default FormField;
