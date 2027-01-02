import { useEffect, useRef } from 'react';
import { BrowserRouter } from 'react-router';

import { refreshAccessToken, warmUpBackendApi } from '@/api/base-api';
import { queryClient } from '@/api/queryClient';
import ScrollToTop from '@/components/ScrollToTop/ScrollToTop';
import { useAutoLogout } from '@/hooks/useAutoLogout';
import RoutesApp from '@/routes/RoutesApp';

import { getByUserApi, useAuthStore, useGetByUser } from './features/auth';

const App = () => {
  const accessToken = useAuthStore(state => state.accessToken);
  const authInitialized = useAuthStore(state => state.authInitialized);
  const hasBootstrappedRef = useRef(false);

  useEffect(() => {
    warmUpBackendApi();

    if (hasBootstrappedRef.current) return;
    hasBootstrappedRef.current = true;

    const bootstrapAuth = async () => {
      try {
        const newToken = await refreshAccessToken();
        if (!newToken) return;

        const res = await getByUserApi();
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const rawData = (res.data as any)?.data ?? res.data;
        if (rawData) {
          useAuthStore
            .getState()
            .setUser(
              rawData,
              Array.isArray(rawData.permissionCodes)
                ? rawData.permissionCodes
                : undefined
            );
          queryClient.setQueryData(['getByUserApi'], rawData);
        } else {
          useAuthStore.getState().logout();
        }
      } catch {
        useAuthStore.getState().logout();
      } finally {
        useAuthStore.getState().setAuthInitialized(true);
      }
    };

    void bootstrapAuth();
  }, []);

  useAutoLogout();
  useGetByUser({
    enabled: authInitialized && Boolean(accessToken),
    staleTime: 60_000,
  });

  return (
    <BrowserRouter>
      <ScrollToTop />
      <RoutesApp />
    </BrowserRouter>
  );
};

export default App;
