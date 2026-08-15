import './index.css';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { ConfigProvider } from 'antd';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import ErrorBoundary from '@/components/ErrorBoundary/ErrorBoundary.tsx';
import { themeConfig } from '@/theme';

import App from './App.tsx';

const queryClient = new QueryClient();

if (import.meta.env.VITE_ENABLE_MOCKS === 'true') {
  await import('./mocks');
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <ConfigProvider theme={themeConfig}>
          <App />
        </ConfigProvider>

        <ReactQueryDevtools />
      </QueryClientProvider>
    </ErrorBoundary>
  </StrictMode>
);
