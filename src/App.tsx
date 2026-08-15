import { BrowserRouter } from 'react-router';

import ScrollToTop from '@/components/ScrollToTop/ScrollToTop';
import RoutesApp from '@/routes/RoutesApp';

import { useAuthStore, useGetByUser } from './features/auth';

const App = () => {
  const { accessToken } = useAuthStore();

  useGetByUser({ enabled: !!accessToken });
  return (
    <BrowserRouter basename="/loyalty-inside">
      <ScrollToTop />
      <RoutesApp />
    </BrowserRouter>
  );
};

export default App;
