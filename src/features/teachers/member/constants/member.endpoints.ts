export const MemberEndpoints = {
  GET_LIST: '/operation/member/search',
  GET_MEMBER_DETAIL: '/operation/member/:id/detail',
  GET_MEMBER_OPTIONS: '/operation/member/attribute/:enum_name',
} as const;
