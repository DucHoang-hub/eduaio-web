import { Outlet } from 'react-router';

import AppHeader from '@/components/AppHeader/AppHeader';

const StudentLayout = () => {
  return (
    <div id="student-layout" className="min-h-screen bg-[#f9fafb]">
      <AppHeader hasSidebar={false} />
      <main className="pt-20 px-6 max-w-7xl mx-auto pb-10">
        <Outlet />
      </main>
    </div>
  );
};

export default StudentLayout;

