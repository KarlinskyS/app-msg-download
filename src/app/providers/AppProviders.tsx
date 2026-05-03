import type { ReactNode } from 'react';
import { appConfig } from '@app/config';
import { createHttpClient } from '@shared/lib';
import { attachSessionInterceptors, logoutSession, refreshSession, useSessionStore } from '@entities/session';

import { BackdropProvider } from './BackdropProvider';
import { HttpClientProvider } from './HttpClientProvider';
import { QueryProvider } from './QueryProvider';
import { ThemeProvider } from './ThemeProvider';
import { ToastProvider } from './ToastProvider';
import { TranslationProvider } from './TranslationProvider';

interface AppProvidersProps {
  children: ReactNode;
}

const httpClient = createHttpClient({ baseURL: appConfig.apiUrl });
const setSessionStatus = useSessionStore.getState().setStatus;
attachSessionInterceptors(httpClient, {
  refreshSession: async () => {
    await refreshSession(httpClient);
    setSessionStatus('authenticated');
  },
  onSessionExpired: () => {
    setSessionStatus('unauthenticated');
    void logoutSession(httpClient);
  },
});

export const AppProviders = ({ children }: AppProvidersProps) => {
  return (
    <TranslationProvider>
      <ThemeProvider>
        <HttpClientProvider client={httpClient}>
          <QueryProvider>
            <ToastProvider>
              <BackdropProvider>{children}</BackdropProvider>
            </ToastProvider>
          </QueryProvider>
        </HttpClientProvider>
      </ThemeProvider>
    </TranslationProvider>
  );
};
