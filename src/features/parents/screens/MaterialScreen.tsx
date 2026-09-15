import AppPage from '@/components/AppPage/AppPage';
import { FormField, InputField } from '@/components/Form';

const ActivityScreen = () => {
  return (
    <AppPage titlePage="Thông tin lớp học" hiddenBackPage>
      <div>
        <FormField name="filterName" label="Tên hội viên">
          <InputField />
        </FormField>
      </div>
    </AppPage>
  );
};

export default ActivityScreen;
