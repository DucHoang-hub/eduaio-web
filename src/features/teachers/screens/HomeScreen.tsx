import { BookOutlined, PlusOutlined } from '@ant-design/icons';
import { message, Spin, Tag } from 'antd';
import { useNavigate } from 'react-router';

import AppButton from '@/components/AppButton/AppButton';
import AppPage from '@/components/AppPage/AppPage';
import { useAuthStore } from '@/features/auth';
import { TeacherPaths } from '@/features/teachers/constants';
import {
  useDeleteClass,
  useGetClasses,
} from '@/features/teachers/services/teacher.services';
import {
  type TeacherClassItem,
  useTeacherClassStore,
} from '@/features/teachers/stores/teacherClass.store';

import TeacherClassCard from '../components/TeacherClassCard';

const HomeScreen = () => {
  const navigate = useNavigate();
  const user = useAuthStore(state => state.user);
  const { deleteClass: deleteStoreClass } = useTeacherClassStore();
  const { data: apiClasses, isLoading } = useGetClasses();
  const { mutate: deleteClassMutation } = useDeleteClass();

  const classes = apiClasses ?? [];
  const teacherName = user?.fullName || user?.username || 'Thầy/Cô';

  const handleDeleteClass = (id: string) => {
    deleteStoreClass(id);
    deleteClassMutation(id, {
      onSuccess: () => {
        message.success('Đã xóa thẻ lớp học thành công!');
      },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      onError: (err: any) => {
        const errorMsg =
          err?.response?.data?.detail ||
          err?.message ||
          'Không thể xóa lớp học trên máy chủ!';
        message.error(errorMsg);
      },
    });
  };

  return (
    <AppPage
      titlePage={`Chào buổi sáng, ${teacherName}`}
      hiddenBackPage
      actions={
        <AppButton
          type="primary"
          size="large"
          icon={<PlusOutlined />}
          onClick={() => navigate(TeacherPaths.CREATE_CLASS)}
        >
          Thêm lớp học
        </AppButton>
      }
    >
      <div className="flex flex-col gap-8">
        {/* Classes Section */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <h2 className="text-lg font-bold text-slate-800">
                Lớp học đang phụ trách
              </h2>
              <Tag
                color="blue"
                className="rounded-full px-2.5 py-0.5 text-xs font-semibold"
              >
                {classes.length} lớp
              </Tag>
            </div>
          </div>

          {isLoading ? (
            <div className="flex h-48 items-center justify-center">
              <Spin size="large" />
            </div>
          ) : classes.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {classes.map((cls: TeacherClassItem) => (
                <TeacherClassCard
                  key={cls.id}
                  classItem={cls}
                  onDelete={handleDeleteClass}
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-200 bg-white p-12 text-center shadow-xs transition-all hover:border-blue-300">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 shadow-inner">
                <BookOutlined className="text-3xl" />
              </div>
              <h3 className="mt-4 text-base font-bold text-slate-800">
                Chưa có lớp học nào
              </h3>
              <p className="mt-1.5 max-w-md text-sm text-slate-500">
                Bạn chưa có lớp học nào được phân công hoặc tạo mới. Hãy bắt đầu
                tạo lớp học đầu tiên để quản lý học sinh và tài liệu.
              </p>
              <div className="mt-6">
                <AppButton
                  type="primary"
                  size="large"
                  icon={<PlusOutlined />}
                  onClick={() => navigate(TeacherPaths.CREATE_CLASS)}
                >
                  Thêm mới lớp học
                </AppButton>
              </div>
            </div>
          )}
        </section>
      </div>
    </AppPage>
  );
};

export default HomeScreen;
