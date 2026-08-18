import type { ThemeConfig } from 'antd';

export const themeConfig: ThemeConfig = {
  token: {
    colorPrimary: '#1A365D',
    borderRadius: 8,
    fontSize: 14,
  },
  components: {
    Menu: {
      itemSelectedBg: '#1A365D',
      itemSelectedColor: '#ffffff',
    },
  },
};
