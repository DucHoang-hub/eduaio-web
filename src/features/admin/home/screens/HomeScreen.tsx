import DepartmentAllocation from '../components/DepartmentAllocation/DepartmentAllocation';
import HomeHeader from '../components/HomeHeader/HomeHeader';
import HourlyChart from '../components/HourlyChart/HourlyChart';
import KpiCards from '../components/KpiCards/KpiCards';
import RecentActivities from '../components/RecentActivities/RecentActivities';
import ServerHealth from '../components/ServerHealth/ServerHealth';
import UtilityBar from '../components/UtilityBar/UtilityBar';

const HomeScreen = () => {
  return (
    <div className="font-inter flex flex-col gap-6">
      <HomeHeader />
      <KpiCards />
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="flex flex-col gap-6 xl:col-span-8">
          <HourlyChart />
          <DepartmentAllocation />
        </div>
        <div className="flex flex-col gap-6 xl:col-span-4">
          <ServerHealth />
          <RecentActivities />
        </div>
      </div>
      <UtilityBar />
    </div>
  );
};

export default HomeScreen;
