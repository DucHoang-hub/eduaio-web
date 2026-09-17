import type { FormInstance } from 'antd';
import { type AnyObjectSchema, reach, string, ValidationError } from 'yup';

export const createYupRule = (
  schema: AnyObjectSchema,
  form: FormInstance,
  path: string
) => ({
  async validator() {
    const values = form.getFieldsValue(true);

    try {
      reach(schema, path, values); // cần truyền value để resolve đúng nhánh .when()/.lazy()
    } catch {
      return Promise.resolve(); // path này không do yup quản lý -> bỏ qua
    }

    try {
      await schema.validateAt(path, values);
      return Promise.resolve();
    } catch (error) {
      if (error instanceof ValidationError) {
        // eslint-disable-next-line no-console
        console.table([
          {
            yupPath: error.path,
          },
        ]);
      }
      return Promise.reject((error as ValidationError).message);
    }
  },
});
export const stringField = string().trim();
