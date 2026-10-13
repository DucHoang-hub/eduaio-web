import { Form, type FormItemProps } from 'antd';
import { type FC, type ReactNode, useMemo } from 'react';

import { useAppForm } from '@/components/Form';
import { createYupRule } from '@/schemas/common';
import { cn } from '@/utils';

type FormFieldProps = FormItemProps & {
  children: ReactNode;
  yupPath?: (string | number)[];
  showRequiredMark?: boolean;
};

const FormField: FC<FormFieldProps> = ({
  children,
  rules,
  name,
  yupPath,
  layout = 'vertical',
  className,
  label,
  showRequiredMark,
  ...propsFormField
}) => {
  const { schema, form } = useAppForm();

  const toYupPath = (name: unknown): string => {
    const parts = Array.isArray(name) ? name : [name];

    return parts.reduce<string>((path, part) => {
      if (typeof part === 'number') {
        return `${path}[${part}]`;
      }
      return path ? `${path}.${part}` : String(part);
    }, '');
  };

  const mergedRules = useMemo(() => {
    if (!schema || !form) {
      return rules;
    }

    let rawPath = yupPath;

    if (rawPath === undefined && name !== undefined) {
      if (Array.isArray(name)) {
        rawPath = name;
      } else {
        rawPath = [name];
      }
    }

    if (!rawPath) return rules;

    return [createYupRule(schema, form, toYupPath(rawPath)), ...(rules ?? [])];
  }, [schema, form, name, yupPath, rules]);

  return (
    <Form.Item
      {...propsFormField}
      name={name}
      rules={mergedRules}
      layout={layout}
      className={cn('mb-0!', className)}
      label={
        label && (
          <div className="flex items-center gap-1 font-semibold">
            {label}
            {showRequiredMark && <span className="text-red-600">*</span>}
          </div>
        )
      }
    >
      {children}
    </Form.Item>
  );
};

export default FormField;
