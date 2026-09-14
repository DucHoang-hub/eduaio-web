import { useState } from 'react';
import { Outlet } from 'react-router';

import AppHeader from '@/components/AppHeader/AppHeader';
import AppSidebarMenu from '@/components/AppSidebarMenu/AppSidebarMenu';
import { TEACHER_MENU } from '@/constants/menu.constants';
import { cn } from '@/utils';

const TeacherLayout = () => {
  const [collapsed, setCollapsed] = useState<boolean>(false);
  return (
    <div id="default-layout" className="min-h-screen">
      <AppHeader collapsed={collapsed} />
      <main className="flex mt-16">
        <AppSidebarMenu
          collapsed={collapsed}
          onToggleCollapse={() => setCollapsed(current => !current)}
          menu={TEACHER_MENU}
        />
        <section
          className={cn(
            'flex-1 py-4 px-6 bg-[#F7FAFC] transition-all duration-300',
            collapsed ? 'ml-20.5' : 'ml-62.5'
          )}
        >
          <Outlet />
        </section>
      </main>
    </div>
  );
};

export default TeacherLayout;
