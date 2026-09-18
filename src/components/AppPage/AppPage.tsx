import { LeftOutlined } from '@ant-design/icons';
import { type BreadcrumbProps } from 'antd';
import { type FC, type ReactNode } from 'react';
import { useNavigate } from 'react-router';

import AppBreadcrumb from '../AppBreadcrumb/AppBreadcrumb';
import AppButton from '../AppButton/AppButton';

type AppPageProps = {
  children: ReactNode;
  breadcrumb?: BreadcrumbProps['items'];
  titlePage?: ReactNode;
  actions?: ReactNode;
  search?: ReactNode;
  hiddenBackPage?: boolean;
};

const AppPage: FC<AppPageProps> = ({
  titlePage,
  actions,
  children,
  breadcrumb,
  search,
  hiddenBackPage,
}) => {
  const navigate = useNavigate();

  const handleBackPage = () => {
    navigate(-1);
  };

  return (
    <section>
      <AppBreadcrumb items={breadcrumb} />

      <div className="mt-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          {!hiddenBackPage && (
            <AppButton
              icon={<LeftOutlined />}
              color="default"
              variant="text"
              size="small"
              onClick={handleBackPage}
            />
          )}

          <h1 className="text-2xl font-semibold">{titlePage}</h1>
        </div>

        {actions}
      </div>

      {search && <div className="mt-5">{search}</div>}

      {children}
    </section>
  );
};

export default AppPage;
