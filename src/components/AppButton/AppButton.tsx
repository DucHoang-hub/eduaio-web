import { Button, type ButtonProps } from 'antd';
import { type FC } from 'react';

type AppButtonProps = ButtonProps & {};

const AppButton: FC<AppButtonProps> = ({ ...propsAppButton }) => {
  return <Button {...propsAppButton} />;
};

export default AppButton;
