import AppPage from '@/components/AppPage/AppPage';
import { FormField, InputField } from '@/components/Form';

const HomeScreen = () => {
  return (
    <AppPage titlePage="Trang chủ" hiddenBackPage>
      <div className="grid grid-cols-4 gap-5">
        <FormField name="filterName" label="Tên khách hàng">
          <InputField />
        </FormField>
      </div>
    </AppPage>
  );
};

export default HomeScreen;
