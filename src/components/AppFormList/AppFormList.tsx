import { Form, type FormListFieldData, type FormListOperation } from 'antd';
import type { FormListProps } from 'antd/es/form';
import { type FC, useMemo } from 'react';

import { createYupRule } from '@/schemas/common';

import { useAppForm } from '../Form';

type AppFormListProps = {
  name: string | number | (string | number)[];
  rules?: FormListProps['rules'];
  yupPath?: (string | number)[];
  onOperation?: (action: FormListOperation) => void;
  renderContent: (
    fields: FormListFieldData[],
    operation: FormListOperation
  ) => React.ReactNode;
};

const AppFormList: FC<AppFormListProps> = ({
  name,
  rules,
  yupPath,
  onOperation,
  renderContent,
}) => {
  const { schema, form } = useAppForm();

  const toYupPath = (name: unknown): string => {
    const parts = Array.isArray(name) ? name : [name];

    return parts.reduce<string>((path, part) => {
      if (typeof path === 'number') {
        return `${path}[$(part)]`;
      }
      return path ? `${path}.${part}` : String(part);
    }, '');
  };

  const mergeRules = useMemo(() => {
    if (!schema || !form) return rules;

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
    <Form.List name={name} rules={mergeRules}>
      {(fields, operation, meta) => {
        onOperation?.(operation);
        return (
          <>
            {renderContent(fields, operation)}
            {!fields.length && (
              <div className="ant-form-item-explain-error mt-2 text-danger">
                {meta.errors}
              </div>
            )}
          </>
        );
      }}
    </Form.List>
  );
};

export default AppFormList;
