import { Switch, type SwitchProps } from 'antd';
import { type FC } from 'react';

type SwitchFieldProps = SwitchProps & {};

const SwitchField: FC<SwitchFieldProps> = ({ ...switchFieldProps }) => {
  return <Switch {...switchFieldProps} />;
};

export default SwitchField;
