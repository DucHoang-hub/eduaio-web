import { Outlet } from 'react-router';

const AuthLayout = () => {
  return (
    <div id="auth-layout" className="auth-page">
      <main className="flex w-full flex-1 items-center justify-center py-4">
        <Outlet />
      </main>
    </div>
  );
};

export default AuthLayout;
