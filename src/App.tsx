import { BrowserRouter } from 'react-router';

import ScrollToTop from '@/components/ScrollToTop/ScrollToTop';
import { useAutoLogout } from '@/hooks/useAutoLogout';
import RoutesApp from '@/routes/RoutesApp';

import { useAuthStore, useGetByUser } from './features/auth';

const App = () => {
  const { accessToken } = useAuthStore();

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
