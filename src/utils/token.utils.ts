type JwtPayload = Record<string, unknown> & {
  exp?: number;
};

export const decodeJwt = <T extends Record<string, unknown> = JwtPayload>(
  token: string
): T | null => {
  try {
    const payload = token.split('.')[1];
    if (!payload) return null;

    const base64 = payload.replace(/-/g, '+').replace(/_/g, '/');
    const paddedBase64 = base64.padEnd(
      base64.length + ((4 - (base64.length % 4)) % 4),
      '='
    );
    const binaryPayload = atob(paddedBase64);
    const bytes = Uint8Array.from(binaryPayload, character =>
      character.charCodeAt(0)
    );

    return JSON.parse(new TextDecoder().decode(bytes)) as T;
  } catch {
    return null;
  }
};

export const getTokenExpirationTime = (token: string): number | null => {
  const payload = decodeJwt(token);
  if (
    !payload ||
    typeof payload.exp !== 'number' ||
    !Number.isFinite(payload.exp)
  ) {
    return null;
  }

  return payload.exp * 1000;
};

export const isTokenExpired = (
  token: string | null | undefined,
  now = Date.now()
): boolean => {
  if (!token) return true;

  const expirationTime = getTokenExpirationTime(token);
  return expirationTime === null || expirationTime <= now;
};
