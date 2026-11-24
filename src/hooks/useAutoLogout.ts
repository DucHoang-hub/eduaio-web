import { useEffect } from 'react';

import { useAuthStore } from '@/features/auth/stores/auth.store';
import { getTokenExpirationTime, isTokenExpired } from '@/utils/token.utils';

const MAX_TIMEOUT = 2_147_483_647;

export const useAutoLogout = () => {
  const accessToken = useAuthStore(state => state.accessToken);
  const logout = useAuthStore(state => state.logout);

  useEffect(() => {
    if (!accessToken) return;

    let timeoutId: ReturnType<typeof setTimeout>;

    const checkExpiration = () => {
      if (isTokenExpired(accessToken)) {
        logout();
        return;
      }

      const expirationTime = getTokenExpirationTime(accessToken);
      if (expirationTime === null) {
        logout();
        return;
      }

      const delay = expirationTime - Date.now();
      timeoutId = setTimeout(checkExpiration, Math.min(delay, MAX_TIMEOUT));
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState !== 'visible') return;

      clearTimeout(timeoutId);
      checkExpiration();
    };

    checkExpiration();
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      clearTimeout(timeoutId);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [accessToken, logout]);
};
