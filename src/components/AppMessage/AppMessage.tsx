import { message } from 'antd';

const DEFAULT_DURATION = 3;

const AppMessage = {
  success: (content: string, duration = DEFAULT_DURATION) =>
    message.success({ content, duration }),

  error: (content: string, duration = DEFAULT_DURATION) =>
    message.error({ content, duration }),

  warning: (content: string, duration = DEFAULT_DURATION) =>
    message.warning({ content, duration }),

  info: (content: string, duration = DEFAULT_DURATION) =>
    message.info({ content, duration }),

  loading: (content: string, duration = 0) =>
    message.loading({ content, duration }),

  destroy: () => message.destroy(),
};

export default AppMessage;
