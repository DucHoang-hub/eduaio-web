import { TimePicker, type TimePickerProps } from 'antd';
import { type FC } from 'react';

type TimePickerFieldProps = TimePickerProps & {};

const TimePickerField: FC<TimePickerFieldProps> = ({
  ...timePickerFieldProps
}) => {
  return <TimePicker {...timePickerFieldProps} />;
};

export default TimePickerField;
