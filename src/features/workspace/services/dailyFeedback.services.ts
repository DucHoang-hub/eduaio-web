import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import type { QueryHookOptions } from '@/types/app.types';

import {
  deleteDailyFeedbackApi,
  getDailyFeedbackCalendarApi,
  upsertDailyFeedbackApi,
} from '../api/dailyFeedback.api';
import type {
  DailyFeedbackCalendarResponse,
  DeleteDailyFeedbackParams,
  GetDailyFeedbackCalendarParams,
  UpsertDailyFeedbackRequest,
} from '../types/dailyFeedback.types';

export const useGetDailyFeedbackCalendar = (
  params: GetDailyFeedbackCalendarParams,
  options?: QueryHookOptions<DailyFeedbackCalendarResponse>
) => {
  return useQuery<DailyFeedbackCalendarResponse>({
    queryKey: [
      'getDailyFeedbackCalendarApi',
      params.month,
      params.classId ?? 'ALL',
    ],
    queryFn: async () => {
      const res = await getDailyFeedbackCalendarApi(params);
      const raw = res.data as
        | DailyFeedbackCalendarResponse
        | { data?: DailyFeedbackCalendarResponse };
      const payload =
        raw && 'data' in raw && raw.data
          ? raw.data
          : (raw as DailyFeedbackCalendarResponse);
      return {
        month: payload?.month ?? params.month,
        events: Array.isArray(payload?.events) ? payload.events : [],
        students: Array.isArray(payload?.students) ? payload.students : [],
      };
    },
    ...options,
  });
};

export const useUpsertDailyFeedback = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ['upsertDailyFeedbackApi'],
    mutationFn: async (payload: UpsertDailyFeedbackRequest) => {
      const res = await upsertDailyFeedbackApi(payload);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['getDailyFeedbackCalendarApi'],
      });
      queryClient.invalidateQueries({
        queryKey: ['getMonthlyReportsApi'],
      });
    },
  });
};

export const useDeleteDailyFeedback = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ['deleteDailyFeedbackApi'],
    mutationFn: async ({ classId, feedbackId }: DeleteDailyFeedbackParams) => {
      const res = await deleteDailyFeedbackApi(classId, feedbackId);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['getDailyFeedbackCalendarApi'],
      });
      queryClient.invalidateQueries({
        queryKey: ['getMonthlyReportsApi'],
      });
    },
  });
};
