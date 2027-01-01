import type { AxiosResponse } from 'axios';

import { instanceApi } from '@/api/base-api';

import type {
  DailyFeedbackCalendarResponse,
  DailyFeedbackItem,
  DailyFeedbackMonthlySummaryResponse,
  GetDailyFeedbackCalendarParams,
  GetDailyFeedbackMonthlySummaryParams,
  GetDailyFeedbacksParams,
  UpsertDailyFeedbackRequest,
} from '../types/dailyFeedback.types';

export const getDailyFeedbackCalendarApi = (
  params: GetDailyFeedbackCalendarParams
): Promise<AxiosResponse<DailyFeedbackCalendarResponse>> => {
  return instanceApi.get('/daily-feedbacks/calendar', { params });
};

export const getClassDailyFeedbacksApi = (
  params: GetDailyFeedbacksParams
): Promise<AxiosResponse<DailyFeedbackItem[]>> => {
  const { classId, ...query } = params;
  return instanceApi.get(`/classes/${classId}/daily-feedbacks`, {
    params: query,
  });
};

export const getDailyFeedbackMonthlySummaryApi = (
  params: GetDailyFeedbackMonthlySummaryParams
): Promise<AxiosResponse<DailyFeedbackMonthlySummaryResponse>> => {
  const { classId, ...query } = params;
  return instanceApi.get(
    `/classes/${classId}/daily-feedbacks/monthly-summary`,
    { params: query }
  );
};

export const upsertDailyFeedbackApi = (
  payload: UpsertDailyFeedbackRequest
): Promise<AxiosResponse<DailyFeedbackItem>> => {
  const { classId, ...data } = payload;
  return instanceApi.post(`/classes/${classId}/daily-feedbacks`, data);
};

export const deleteDailyFeedbackApi = (
  classId: string | number,
  feedbackId: number
): Promise<AxiosResponse<unknown>> => {
  return instanceApi.delete(
    `/classes/${classId}/daily-feedbacks/${feedbackId}`
  );
};
