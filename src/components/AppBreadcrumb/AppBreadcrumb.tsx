import { Breadcrumb, type BreadcrumbProps } from 'antd';
import type { FC } from 'react';

type AppBreadcrumbProps = BreadcrumbProps & {};

const AppBreadcrumb: FC<AppBreadcrumbProps> = ({ ...appBreadcrumbProps }) => {
  return <Breadcrumb {...appBreadcrumbProps} />;
};

export default AppBreadcrumb;
