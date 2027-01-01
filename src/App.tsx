import { useEffect } from 'react';
import { BrowserRouter } from 'react-router';

import { warmUpBackendApi } from '@/api/base-api';
import ScrollToTop from '@/components/ScrollToTop/ScrollToTop';
import { useAutoLogout } from '@/hooks/useAutoLogout';
import RoutesApp from '@/routes/RoutesApp';

import { useAuthStore, useGetByUser } from './features/auth';

const App = () => {
  const { accessToken } = useAuthStore();

  useEffect(() => {
    warmUpBackendApi();
  }, []);

  useAutoLogout();
  useGetByUser({ enabled: !!accessToken });
  return (
    <BrowserRouter>
      <ScrollToTop />
      <RoutesApp />
    </BrowserRouter>
  );
};

export default App;
