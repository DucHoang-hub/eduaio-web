import { Input } from 'antd';
import { type ComponentProps, type FC } from 'react';

type TextAreaProps = ComponentProps<typeof Input.TextArea>;

type TextAreaFieldProps = TextAreaProps & {};

const TextAreaField: FC<TextAreaFieldProps> = ({ ...textAreaFieldProps }) => {
  return <Input.TextArea {...textAreaFieldProps} />;
};

export default TextAreaField;
