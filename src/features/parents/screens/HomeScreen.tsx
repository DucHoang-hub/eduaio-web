import AppPage from '@/components/AppPage/AppPage';

import RecentActivities from '../components/RecentActivities/RecentActivities';
import ServerPerformance from '../components/ScheduleHome/ScheduleHome';

const HomeScreen = () => {
  return (
    <AppPage titlePage="Chào buổi sáng, thầy Đức" hiddenBackPage>
      <div className="flex flex-col gap-6">
        <p className="text-sm ">Hôm nay có ... ca dạy.</p>

        <div className="grid grid-cols-1 gap-5 grid-cols-3">
          <div className="col-span-2">
            <ServerPerformance />
            <ServerPerformance />
          </div>
          <div className="flex flex-col gap-10 ">
            <RecentActivities />
            <RecentActivities />
          </div>
        </div>
      </div>
    </AppPage>
  );
};

export default HomeScreen;
