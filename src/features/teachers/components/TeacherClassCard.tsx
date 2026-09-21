import {
  ArrowRightOutlined,
  EnvironmentOutlined,
  RobotOutlined,
  TeamOutlined,
  UserOutlined,
} from '@ant-design/icons';
import { Avatar, Typography } from 'antd';
import { useNavigate } from 'react-router';

import AppButton from '@/components/AppButton/AppButton';
import { TeacherPaths } from '@/features/teachers/constants';
import {
  type TeacherClassItem,
  useTeacherClassStore,
} from '@/features/teachers/stores/teacherClass.store';

const { Text, Title } = Typography;

interface TeacherClassCardProps {
  classItem: TeacherClassItem;
}

export const TeacherClassCard = ({ classItem }: TeacherClassCardProps) => {
  const navigate = useNavigate();
  const selectClass = useTeacherClassStore(state => state.selectClass);

  const handleGoToClassDetail = () => {
    selectClass(classItem.id);
    navigate(TeacherPaths.CLASS);
  };

  const gradientClass = classItem.bgGradient || 'from-blue-900 to-blue-700';

  return (
    <div className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg">
      <div
        className={`relative bg-gradient-to-r ${gradientClass} p-5 text-white transition-all`}
      >
        <div className="flex items-center justify-between">
          <span className="font-mono text-xs font-medium tracking-wider text-blue-200/90 uppercase">
            {classItem.classCode}
          </span>
          {classItem.gradeLevel && (
            <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-medium text-white backdrop-blur-xs">
              {classItem.gradeLevel}
            </span>
          )}
        </div>

        <Title
          level={4}
          className="mb-1! mt-2 line-clamp-1 font-bold text-white!"
          title={classItem.className}
        >
          {classItem.className}
        </Title>

        <div className="flex items-center gap-2 text-xs text-blue-100/80">
          <span>{classItem.semester || 'Học kỳ 2'}</span>
          <span>•</span>
          <span>{classItem.academicYear || '2023-2024'}</span>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div className="space-y-3.5">
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <Avatar
                size={28}
                icon={<UserOutlined />}
                className="bg-blue-100 text-blue-600"
              />
              <div>
                <span className="text-slate-400">Giáo viên:</span>{' '}
                <span className="font-medium text-slate-700">
                  {classItem.teacherName || 'Thầy Đức'}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1.5 rounded-md bg-slate-50 px-2 py-1 font-medium text-slate-600">
              <TeamOutlined className="text-blue-600" />
              <span>
                {classItem.currentStudents} / {classItem.targetStudents} HS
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
                className={`font-medium ${
                  classItem.enableAiTutor
                    ? 'text-emerald-600'
                    : 'text-slate-400'
                }`}
              >
                {classItem.enableAiTutor ? 'Đã bật' : 'Chưa bật'}
              </span>
            </div>

            {classItem.room && (
              <div className="flex items-center gap-1 text-slate-500">
                <EnvironmentOutlined className="text-slate-400" />
                <span>{classItem.room}</span>
              </div>
            )}
          </div>
        </div>

        <div className="mt-5 border-t border-slate-100 pt-4">
          <AppButton
            type="primary"
            block
            icon={<ArrowRightOutlined />}
            iconPosition="end"
            className="font-medium"
            onClick={handleGoToClassDetail}
          >
            Thông tin lớp học
          </AppButton>
        </div>
      </div>
    </div>
  );
};

export default TeacherClassCard;
