import {
  DownOutlined,
  FilterOutlined,
  SearchOutlined,
  UpOutlined,
} from '@ant-design/icons';
import { Collapse, type CollapseProps, type FormProps } from 'antd';
import { type FC, type ReactNode, useEffect } from 'react';

import AppButton from '../AppButton/AppButton';
import { AppForm, FormAction, useForm } from '../Form';

type AppSearchFilterProps = CollapseProps & {
  children: ReactNode;
  initFormSearch: FormProps['initialValues'];
  onFinishSearch?: FormProps['onFinish'];
  onResetForm?: () => void;
};

const AppSearchFilter: FC<AppSearchFilterProps> = ({
  children,
  initFormSearch,
  onFinishSearch,
  onResetForm,
  ...appSearchFilterProps
}) => {
  const [form] = useForm();

  useEffect(() => {
    form.setFieldsValue(initFormSearch);
  }, [form, initFormSearch]);

  const handleResetForm = () => {
    onResetForm?.();
    form.resetFields();
  };
  return (
    <Collapse
      {...appSearchFilterProps}
      defaultActiveKey="1"
      className="bg-white!"
      expandIconPlacement="end"
      expandIcon={value => (
        <div className="flex items-center gap-2">
          {value.isActive ? (
            <>
              <UpOutlined />
              Thu gọn
            </>
          ) : (
            <>
              <DownOutlined />
              Mở rộng
            </>
          )}
        </div>
      )}
      items={[
        {
          key: '1',
          label: (
            <div className="flex items-center gap-2">
              <FilterOutlined /> Bộ lọc tìm kiếm
            </div>
          ),
          children: (
            <AppForm onFinish={onFinishSearch} form={form}>
              {children}

              <FormAction className="mt-5">
                <AppButton onClick={handleResetForm}>Hủy</AppButton>
                <AppButton
                  htmlType="submit"
                  type="primary"
                  icon={<SearchOutlined />}
                >
                  Tìm kiếm
                </AppButton>
              </FormAction>
            </AppForm>
          ),
        },
      ]}
    />
  );
};

export default AppSearchFilter;
