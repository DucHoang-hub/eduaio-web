import type { ThemeConfig } from 'antd';

export const themeConfig: ThemeConfig = {
  token: {
    colorPrimary: '#1A365D',
    colorInfo: '#1A365D',
    borderRadius: 8,
    fontSize: 14,
  },
  components: {
    Menu: {
      itemSelectedBg: '#1A365D',
      itemSelectedColor: '#ffffff',
    },
    Button: {
      borderRadius: 8,
      controlHeight: 36,
    },
    Card: {
      borderRadiusLG: 12,
    },
    Modal: {
      borderRadiusLG: 12,
    },
    Table: {
      headerBg: '#f8fafc',
      headerColor: '#334155',
      borderColor: '#e2e8f0',
    },
  },
};
