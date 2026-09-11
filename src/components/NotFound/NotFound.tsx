import { Result } from 'antd';
import { useNavigate } from 'react-router';

import AppButton from '@/components/AppButton/AppButton';
import { HomePaths } from '@/features/admin/home';

const NotFound = () => {
  const navigate = useNavigate();

  const handleGoHome = () => {
    navigate(HomePaths.HOME);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <Result
        status="404"
        title="404"
        subTitle="Xin lỗi, trang bạn đang tìm kiếm không tồn tại."
        extra={
          <AppButton type="primary" onClick={handleGoHome}>
            Quay về trang chủ
          </AppButton>
        }
      />
    </div>
  );
};

export default NotFound;
