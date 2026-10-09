import {
  ArrowRightOutlined,
  DeleteOutlined,
  EnvironmentOutlined,
  HomeOutlined,
  RobotOutlined,
  TeamOutlined,
  UserOutlined,
} from '@ant-design/icons';
import { Avatar, message, Popconfirm, Typography } from 'antd';
import type React from 'react';
import { useNavigate } from 'react-router';

import AppButton from '@/components/AppButton/AppButton';
import AppCard from '@/components/AppCard/AppCard';
import { TeacherPaths } from '@/features/teachers/constants';
import {
  formatGradeLevel,
  formatSemester,
  formatTeachingLocation,
} from '@/features/teachers/helpers/teacher.helpers';
import {
  type TeacherClassItem,
  useTeacherClassStore,
} from '@/features/teachers/stores/teacherClass.store';
import { cn } from '@/utils';

const { Text, Title } = Typography;

export interface TeacherClassCardProps {
  classItem: TeacherClassItem;
  onDelete?: (id: string) => void;
  showDeleteButton?: boolean;
  isPreview?: boolean;
}

export const TeacherClassCard = ({
  classItem,
  onDelete,
  showDeleteButton = true,
  isPreview = false,
}: TeacherClassCardProps) => {
  const navigate = useNavigate();
  const selectClass = useTeacherClassStore(state => state.selectClass);
  const deleteClass = useTeacherClassStore(state => state.deleteClass);

  const handleGoToClassDetail = () => {
    if (isPreview) {
      message.info('Đây là chế độ xem trước thẻ lớp học');
      return;
    }
    selectClass(classItem.id);
    navigate(TeacherPaths.CLASS);
  };

  const handleDelete = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (onDelete) {
      onDelete(classItem.id);
    } else {
      deleteClass(classItem.id);
      message.success('Đã xóa thẻ lớp học thành công!');
    }
  };

  const gradientClass = classItem.bgGradient || 'from-blue-900 to-blue-700';
  const formattedSemester = formatSemester(classItem.semester);
  const formattedGrade = formatGradeLevel(classItem.gradeLevel);
  const isTutor = classItem.classType === 'TUTOR';
  const locationLabel = isTutor
    ? classItem.teachingLocation ||
      classItem.locationAddress ||
      formatTeachingLocation(classItem.teachingLocationType) ||
      classItem.room
    : classItem.room;

  return (
    <AppCard
      className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg p-0 [&>.ant-card-body]:p-0 [&>.ant-card-body]:flex [&>.ant-card-body]:flex-col [&>.ant-card-body]:flex-1 [&>.ant-card-body]:justify-between"
      styles={{
        body: {
          padding: 0,
          display: 'flex',
          flexDirection: 'column',
          flex: 1,
          justifyContent: 'space-between',
        },
      }}
    >
      <div
        className={cn(
          'relative bg-gradient-to-r p-5 text-white transition-all',
          gradientClass
        )}
      >
        <div className="flex items-center justify-between">
          <span className="font-mono text-xs font-medium tracking-wider text-blue-200/90 uppercase">
            {classItem.classCode || (isTutor ? 'DẠY KÈM' : 'MÃ LỚP')}
          </span>
          <div className="flex items-center gap-1.5">
            {isTutor && (
              <span className="rounded-full bg-amber-400/25 border border-amber-300/40 px-2 py-0.5 text-[10px] font-semibold text-amber-100 backdrop-blur-xs">
                Gia sư
              </span>
            )}
            {formattedGrade && (
              <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-medium text-white backdrop-blur-xs">
                {formattedGrade}
              </span>
            )}
          </div>
        </div>

        <Title
          level={4}
          className="mb-1! mt-2 line-clamp-1 font-bold text-white!"
          title={classItem.className}
        >
          {classItem.className || 'Tên lớp học'}
        </Title>

        <div className="flex items-center gap-2 text-xs text-blue-100/80">
          {formattedSemester && <span>{formattedSemester}</span>}
          {formattedSemester && classItem.academicYear && <span>•</span>}
          {classItem.academicYear && <span>{classItem.academicYear}</span>}
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div className="space-y-3.5">
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <Avatar
                size={28}
                icon={isTutor ? <HomeOutlined /> : <UserOutlined />}
                className="bg-blue-100 text-blue-600"
              />
              <div>
                <span>
                  {isTutor ? 'Gia sư: ' : 'Giáo viên: '}
                  {classItem.teacherName || 'Chưa cập nhật'}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1.5 rounded-md bg-slate-50 px-2 py-1 font-medium text-slate-600">
              <TeamOutlined className="text-blue-600" />
              <span>
                {classItem.currentStudents ?? 0}
                {!isPreview && ` / ${classItem.targetStudents}`} HS
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-slate-100 pt-3 text-xs">
            <div className="flex items-center gap-1.5">
              <RobotOutlined
                className={
                  classItem.enableAiTutor
                    ? 'text-emerald-600'
                    : 'text-slate-300'
                }
              />
              <Text className="text-slate-500">Trợ giảng AI:</Text>
              <span
                className={cn(
                  'font-medium',
                  classItem.enableAiTutor
                    ? 'text-emerald-600'
                    : 'text-slate-400'
                )}
              >
                {classItem.enableAiTutor ? 'Đã bật' : 'Chưa bật'}
              </span>
            </div>

            {locationLabel && (
              <div
                className="flex items-center gap-1 text-slate-500 max-w-[140px] truncate"
                title={locationLabel}
              >
                <EnvironmentOutlined className="text-slate-400 shrink-0" />
                <span className="truncate">{locationLabel}</span>
              </div>
            )}
          </div>
        </div>

        {!isPreview && (
          <div className="mt-5 flex items-center gap-2 border-t border-slate-100 pt-4">
            <AppButton
              type="primary"
              className="flex-1 font-medium"
              icon={<ArrowRightOutlined />}
              onClick={handleGoToClassDetail}
            >
              Thông tin lớp học
            </AppButton>
            {showDeleteButton && (
              <Popconfirm
                title="Xóa thẻ lớp học"
                description="Bạn có chắc chắn muốn xóa thẻ lớp học này không?"
                okText="Xóa"
                cancelText="Hủy"
                okButtonProps={{ danger: true }}
                onConfirm={handleDelete}
              >
                <AppButton
                  danger
                  icon={<DeleteOutlined />}
                  className="font-medium shrink-0"
                >
                  Xóa lớp
                </AppButton>
              </Popconfirm>
            )}
          </div>
        )}
      </div>
    </AppCard>
  );
};

export default TeacherClassCard;
