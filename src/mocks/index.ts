import MockAdapter from 'axios-mock-adapter';

import { instanceApi } from '@/api/base-api';

import { registerAuthMock } from './auth';
import { registerWorkspaceMock } from './workspace';

const mock = new MockAdapter(instanceApi, {
  delayResponse: 500,
});

// register
registerAuthMock(mock);
registerWorkspaceMock(mock);

export default mock;
