import AppPage from '@/components/AppPage/AppPage';

import OnlineTeacher from '../components/OnlineTeacher/OnlineTeacher';
import RecentActivities from '../components/RecentActivities/RecentActivities';
import ServerPerformance from '../components/ServerPerformance/ServerPerformance';
import SystemHealth from '../components/SystemHealth/SystemHealth';
import TotalStudent from '../components/TotalStudent/TotalStudent';

const HomeScreen = () => {
  return (
    <AppPage titlePage="" hiddenBackPage>
      <div className="flex flex-col gap-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Tổng quan hệ thống
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Giám sát sức khỏe nền tảng và hoạt động của người dùng.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          <TotalStudent />
          <OnlineTeacher />
          <SystemHealth />
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <ServerPerformance />
          </div>
          <RecentActivities />
        </div>
      </div>
    </AppPage>
  );
};

export default HomeScreen;
