import MockAdapter from 'axios-mock-adapter';

import { instanceApi } from '@/api/base-api';

import { registerAuthMock } from './auth';
import { registerMemberMock } from './member';

const mock = new MockAdapter(instanceApi, {
  delayResponse: 500,
});

// register
registerMemberMock(mock);
registerAuthMock(mock);

export default mock;
