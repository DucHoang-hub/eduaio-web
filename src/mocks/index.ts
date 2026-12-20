import MockAdapter from 'axios-mock-adapter';

import { instanceApi } from '@/api/base-api';

import { registerAuthMock } from './auth';
import { registerMonthlyReportMock } from './monthly-report';
import { registerWorkspaceMock } from './workspace';

const mock = new MockAdapter(instanceApi, {
  delayResponse: 500,
});

// register
registerAuthMock(mock);
registerWorkspaceMock(mock);
registerMonthlyReportMock(mock);

export default mock;
