import { Select, type SelectProps } from 'antd';
import { type FC } from 'react';

type SelectFieldProps = SelectProps & {};

const SelectField: FC<SelectFieldProps> = ({ ...selectFieldProps }) => {
  return <Select {...selectFieldProps} />;
};

export default SelectField;
