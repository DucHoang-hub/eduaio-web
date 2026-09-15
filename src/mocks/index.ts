import MockAdapter from 'axios-mock-adapter';

import { instanceApi } from '@/api/base-api';

import { registerAuthMock } from './auth';

const mock = new MockAdapter(instanceApi, {
  delayResponse: 500,
});

// register
registerAuthMock(mock);

export default mock;
