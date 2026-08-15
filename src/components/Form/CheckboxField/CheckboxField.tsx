import { Checkbox, type CheckboxProps } from 'antd';
import { type FC } from 'react';

type CheckboxFieldProps = CheckboxProps & {};

const CheckboxField: FC<CheckboxFieldProps> = ({ ...checkboxFieldProps }) => {
  return <Checkbox {...checkboxFieldProps} />;
};

export default CheckboxField;
