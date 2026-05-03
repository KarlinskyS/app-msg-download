import type { AxiosError, AxiosInstance } from 'axios';
import type { SessionInterceptorOptions, SessionRequestConfig } from './types';

const isAuthRefreshable = (error: AxiosError) => {
  const config = error.config as SessionRequestConfig | undefined;
  if (!config || config.skipAuthRefresh || config.sessionRetry) {
    return false;
  }

  return error.response?.status === 401;
};

export const attachSessionInterceptors = (
  httpClient: AxiosInstance,
  { refreshSession, onSessionExpired }: SessionInterceptorOptions,
) => {
  let refreshPromise: Promise<void> | null = null;

  const responseInterceptor = httpClient.interceptors.response.use(
    (response) => response,
    async (error: AxiosError) => {
      if (!isAuthRefreshable(error)) {
        return Promise.reject(error);
      }

      const originalConfig = error.config as SessionRequestConfig;

      try {
        if (!refreshPromise) {
          refreshPromise = refreshSession().finally(() => {
            refreshPromise = null;
          });
        }

        await refreshPromise;
        originalConfig.sessionRetry = true;
        return httpClient.request(originalConfig);
      } catch (refreshError) {
        onSessionExpired?.();
        return Promise.reject(refreshError);
      }
    },
  );

  return () => {
    httpClient.interceptors.response.eject(responseInterceptor);
  };
};
