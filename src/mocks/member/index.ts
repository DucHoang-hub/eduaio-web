import type MockAdapter from 'axios-mock-adapter';

import {
  MEMBER_ENDPOINT_OPERATION,
  MemberEndpoints,
} from '@/features/admin/member';

import channelOptions from './channel-options.json';
import joinedStatusOptions from './joined-status-options.json';
import memberDetail from './member-detail.json';
import membersList from './member-list.json';

export const registerMemberMock = (mock: MockAdapter) => {
  mock.onGet(MemberEndpoints.GET_LIST).reply(() => {
    return [200, membersList];
  });

  mock
    .onGet(
      MemberEndpoints.GET_MEMBER_OPTIONS.replace(
        ':enum_name',
        MEMBER_ENDPOINT_OPERATION.JOINED_CHANNEL
      )
    )
    .reply(() => {
      return [200, channelOptions];
    });

  mock
    .onGet(
      MemberEndpoints.GET_MEMBER_OPTIONS.replace(
        ':enum_name',
        MEMBER_ENDPOINT_OPERATION.JOINED_STATUS
      )
    )
    .reply(() => {
      return [200, joinedStatusOptions];
    });

  mock
    .onGet(MemberEndpoints.GET_MEMBER_DETAIL.replace(':id', 'MEM-000001'))
    .reply(() => {
      return [200, memberDetail];
    });
};
