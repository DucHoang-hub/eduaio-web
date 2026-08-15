import type { ButtonProps } from 'antd';
import type { FC } from 'react';
import { Link, type LinkProps } from 'react-router';

import AppButton from '@/components/AppButton/AppButton';

type AppLinkButtonProps = ButtonProps &
  Pick<LinkProps, 'to' | 'replace' | 'state' | 'relative'>;

const AppLinkButton: FC<AppLinkButtonProps> = ({
  to,
  replace,
  state,
  relative,
  ...buttonProps
}) => {
  return (
    <Link to={to} replace={replace} state={state} relative={relative}>
      <AppButton {...buttonProps} />
    </Link>
  );
};

export default AppLinkButton;
