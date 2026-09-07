import type { ApiListResponse, ApiResponse, ValueOf } from '@/types/app.types';

import { MEMBER_ENDPOINT_OPERATION } from '../constants/member.constants';

export type QuerySearchMember = {
  page: number;
  perPage: number;
  filterName: string;
  filterPhone: string;
  filterIdCard: string;
  filterMemberId: string;
  filterJoinedStatus: string;
  filterJoinedChannel: string;
};

export type MemberListResponse = ApiListResponse<Member>;

export type Member = {
  memberId: string;
  name: string;
  phone: string;
  email: string;
  idCard: string;
  gender: string;
  seniority: string;
  joinedStatus: string;
  joinedDate: string;
};

export type QuerySearchCampaignType = {
  name: string;
  status: string;
};

export type OperationMemberKey = ValueOf<typeof MEMBER_ENDPOINT_OPERATION>;

export type CardTheme = {
  card: string;
  title: string;
  value: string;
  description?: string;
};

export type MemberOptionsResponse = ApiListResponse<{
  code: string;
  title: string;
}>;

export type MemberDetailResponse = ApiResponse<MemberDetail>;

export type MemberDetail = {
  profile: MemberProfile;
  membershipInfo: MembershipInfo;
  programs: MemberProgram[];
};

export type MemberProfile = {
  name: string;
  phone: string;
  birthDate: string;
  idCard: MemberIdCard;
  email: string;
  gender: string;
  address: {
    permanent: string;
    contact: string;
  };
};

export type MemberIdCard = {
  number: string;
  issuedDate: string | null;
  issuedPlace: string | null;
};

export type MembershipInfo = {
  memberId: string;
  customerType: string;
  kycStatus: string;
  joinedStatus: string;
  joinedDate: string;
  seniority: string;
  joinedChannel: string;
};

export type MemberProgram = {
  id: string;
  name: string;
  tier: string;
  tierExpiryDate: string | null;
  // fGold: MemberPoint;
};
