import { PlusOutlined } from '@ant-design/icons';
import { Spin, Tabs, type TabsProps } from 'antd';
import { useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router';

import AppButton from '@/components/AppButton/AppButton';
import AppPage from '@/components/AppPage/AppPage';
import { SelectField } from '@/components/Form';
import {
  ClassDetail,
  ClassSchedule,
  ClassStudents,
} from '@/features/teachers/components';
import { TeacherPaths } from '@/features/teachers/constants';
import { useGetClasses } from '@/features/teachers/services/teacher.services';
import {
  type TeacherClassItem,
  useTeacherClassStore,
} from '@/features/teachers/stores/teacherClass.store';

const ClassScreen = () => {
  const navigate = useNavigate();
  const { selectedClassId, selectClass } = useTeacherClassStore();
  const { data: apiClasses, isLoading } = useGetClasses();

  const classes = useMemo(() => apiClasses ?? [], [apiClasses]);

  const currentClass =
    classes.find(
      (c: TeacherClassItem) => String(c.id) === String(selectedClassId)
    ) || classes[0];

  useEffect(() => {
    if (
      classes.length > 0 &&
      (!selectedClassId ||
        !classes.some(
          (c: TeacherClassItem) => String(c.id) === String(selectedClassId)
        ))
    ) {
      selectClass(String(classes[0].id));
    }
  }, [classes, selectedClassId, selectClass]);

  const contentTabs: TabsProps['items'] = useMemo(
    () => [
      {
        key: '1',
        label: 'Thông tin lớp học',
        children: currentClass ? (
          <ClassDetail currentClass={currentClass} />
        ) : null,
      },
      {
        key: '2',
        label: 'Lịch học',
        children: (
          <ClassSchedule
            key={currentClass?.id}
            defaultRoom={currentClass?.room}
            classId={currentClass?.id ? String(currentClass.id) : undefined}
          />
        ),
      },
      {
        key: '3',
        label: 'Học sinh',
        children: (
          <ClassStudents
            key={currentClass?.id}
            classId={currentClass?.id ? String(currentClass.id) : undefined}
            classType={currentClass?.classType}
          />
        ),
      },
    ],
    [currentClass]
  );

  const classOptions = useMemo(
    () =>
      classes.map((cls: TeacherClassItem) => ({
        value: String(cls.id),
        label: `${cls.className}`,
      })),
    [classes]
  );

  if (isLoading) {
    return (
      <AppPage titlePage="THÔNG TIN LỚP HỌC">
        <div className="flex h-64 items-center justify-center">
          <Spin size="large" />
        </div>
      </AppPage>
    );
  }

  if (!currentClass) {
    return (
      <AppPage titlePage="THÔNG TIN LỚP HỌC">
        <div className="flex flex-col items-center justify-center py-16">
          <AppButton
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => navigate(TeacherPaths.CREATE_CLASS)}
          >
            Thêm lớp học mới
          </AppButton>
        </div>
      </AppPage>
    );
  }

  const headerActions = (
    <div className="flex items-center gap-2">
      {classes.length >= 1 && (
        <SelectField
          value={currentClass?.id ? String(currentClass.id) : undefined}
          options={classOptions}
          onChange={val => selectClass(val ? String(val) : null)}
          className="min-w-56"
        />
      )}
      <AppButton
        type="primary"
        icon={<PlusOutlined />}
        onClick={() => navigate(TeacherPaths.CREATE_CLASS)}
      >
        Thêm lớp học
      </AppButton>
    </div>
  );

  return (
    <AppPage titlePage="THÔNG TIN LỚP HỌC" actions={headerActions}>
      <div className="flex flex-col gap-5 mt-5">
        <Tabs defaultActiveKey="1" items={contentTabs} />
      </div>
    </AppPage>
  );
};

export default ClassScreen;
