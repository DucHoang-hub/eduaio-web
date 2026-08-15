import { DatePicker, type DatePickerProps } from 'antd';
import { type FC } from 'react';

type DatePickerFieldProps = DatePickerProps & {};

const DatePickerField: FC<DatePickerFieldProps> = ({
  ...datePickerFieldProps
}) => {
  return <DatePicker {...datePickerFieldProps} />;
};

export default DatePickerField;
