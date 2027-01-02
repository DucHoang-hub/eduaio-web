import { useEffect } from 'react';

import { refreshAccessToken } from '@/api/base-api';
import { useAuthStore } from '@/features/auth/stores/auth.store';
import { getTokenExpirationTime } from '@/utils/token.utils';

const MAX_TIMEOUT = 2_147_483_647;
const REFRESH_BUFFER_MS = 60_000;
const MIN_REFRESH_DELAY_MS = 5_000;

export const useAutoLogout = () => {
  const accessToken = useAuthStore(state => state.accessToken);
  const logout = useAuthStore(state => state.logout);

  useEffect(() => {
    if (!accessToken) return;

    let timeoutId: ReturnType<typeof setTimeout> | undefined;
    let cancelled = false;
    let refreshing = false;

    const triggerSilentRefresh = async () => {
      if (cancelled || refreshing) return;
      refreshing = true;
      try {
        const newToken = await refreshAccessToken();
        if (!newToken && !cancelled) {
          logout();
        }
      } finally {
        refreshing = false;
      }
    };

    const scheduleRefresh = (fromVisibilityChange = false) => {
      if (cancelled) return;

      const expirationTime = getTokenExpirationTime(accessToken);
      if (expirationTime === null) {
        void triggerSilentRefresh();
        return;
      }

      const timeUntilExpiry = expirationTime - Date.now();

      if (fromVisibilityChange && timeUntilExpiry <= REFRESH_BUFFER_MS) {
        void triggerSilentRefresh();
        return;
      }

      if (timeUntilExpiry <= 0) {
        void triggerSilentRefresh();
        return;
      }

      const targetDelay = timeUntilExpiry - REFRESH_BUFFER_MS;
      const delay = Math.max(MIN_REFRESH_DELAY_MS, targetDelay);

      if (delay > MAX_TIMEOUT) {
        timeoutId = setTimeout(() => scheduleRefresh(false), MAX_TIMEOUT);
        return;
      }

      timeoutId = setTimeout(() => {
        void triggerSilentRefresh();
      }, delay);
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState !== 'visible') return;

      if (timeoutId) clearTimeout(timeoutId);
      scheduleRefresh(true);
    };

    scheduleRefresh(false);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      cancelled = true;
      if (timeoutId) clearTimeout(timeoutId);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [accessToken, logout]);
};
