type ApiErrorLike = {
  message?: string;
  detail?: string | Array<{ msg?: string }>;
  response?: {
    data?: {
      message?: string;
      detail?: string | Array<{ msg?: string }>;
    };
  };
};

export const getMonthlyReportApiErrorMessage = (
  error: unknown,
  fallback = 'Thao tác thất bại, vui lòng thử lại!'
): string => {
  if (!error || typeof error !== 'object') {
    return fallback;
  }

  const err = error as ApiErrorLike;
  const detail = err.detail ?? err.response?.data?.detail;

  if (Array.isArray(detail) && detail.length > 0 && detail[0]?.msg) {
    return detail[0].msg.replace(/^Value error,\s*/i, '');
  }

  if (typeof detail === 'string' && detail.trim()) {
    return detail.replace(/^Value error,\s*/i, '');
  }

  const msg = err.message ?? err.response?.data?.message;
  if (typeof msg === 'string' && msg.trim()) {
    return msg;
  }

  return fallback;
};
