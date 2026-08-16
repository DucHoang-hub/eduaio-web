import { useState } from 'react';
import { Outlet } from 'react-router';

import AppHeader from '@/components/AppHeader/AppHeader';
import AppSidebarMenu from '@/components/AppSidebarMenu/AppSidebarMenu';
import { cn } from '@/utils/cn';

const DefaultLayout = () => {
  const [collapsed, setCollapsed] = useState<boolean>(false);
  return (
    <div id="default-layout" className="min-h-screen">
      <AppHeader collapsed={collapsed} />
      <main className="flex mt-16">
        <AppSidebarMenu
          collapsed={collapsed}
          onToggleCollapse={() => setCollapsed(current => !current)}
        />
        <section
          className={cn(
            'flex-1 py-4 px-6 bg-[#f9fafb] transition-all duration-300',
            collapsed ? 'ml-20.5' : 'ml-62.5'
          )}
        >
          <Outlet />
        </section>
      </main>
    </div>
  );
};

export default DefaultLayout;
