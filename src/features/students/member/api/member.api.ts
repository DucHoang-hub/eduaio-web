import type { AxiosResponse } from 'axios';

import { instanceApi } from '@/api/base-api';

import { MemberEndpoints } from '../constants';
import type {
  MemberDetailResponse,
  MemberListResponse,
  MemberOptionsResponse,
  OperationMemberKey,
  QuerySearchMember,
} from '../types/member.types';

export const getMemberListApi = (
  params: QuerySearchMember
): Promise<AxiosResponse<MemberListResponse>> => {
  return instanceApi.get(MemberEndpoints.GET_LIST, { params });
};

export const getMemberOptionsApi = (
  enumName: OperationMemberKey
): Promise<AxiosResponse<MemberOptionsResponse>> => {
  return instanceApi.get(
    MemberEndpoints.GET_MEMBER_OPTIONS.replace(':enum_name', enumName)
  );
};

export const getMemberDetailApi = (
  memberId: string
): Promise<AxiosResponse<MemberDetailResponse>> => {
  return instanceApi.get(
    MemberEndpoints.GET_MEMBER_DETAIL.replace(':id', memberId)
  );
};
