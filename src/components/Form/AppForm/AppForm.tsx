import { Form, type FormProps } from 'antd';
import { type FC, memo, type ReactNode, useEffect, useRef } from 'react';
import { type AnyObjectSchema } from 'yup';

import { FormContext } from '@/components/Form/FormContext/FormContext';

type AppFormProps = FormProps & {
  children: ReactNode;
  schema?: AnyObjectSchema;
};

const AppForm: FC<AppFormProps> = ({
  children,
  form,
  schema,
  initialValues,
  ...props
}) => {
  const prevInitialValuesRef = useRef<string | undefined>(undefined);

  useEffect(() => {
    if (!form || initialValues === undefined) {
      return;
    }

    try {
      const serialized = JSON.stringify(initialValues);
      if (prevInitialValuesRef.current === undefined) {
        prevInitialValuesRef.current = serialized;
        form.setFieldsValue(initialValues);
        return;
      }

      if (prevInitialValuesRef.current !== serialized) {
        prevInitialValuesRef.current = serialized;
        form.setFieldsValue(initialValues);
      }
    } catch {
      if (prevInitialValuesRef.current === undefined) {
        prevInitialValuesRef.current = '';
        form.setFieldsValue(initialValues);
      }
    }
  }, [form, initialValues]);

  return (
    <Form
      requiredMark={false}
      form={form}
      autoComplete="off"
      initialValues={initialValues}
      {...props}
    >
      <FormContext value={{ form, schema }}>{children}</FormContext>
    </Form>
  );
};

export default memo(AppForm);
