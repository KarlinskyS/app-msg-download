import type { AxiosRequestConfig } from 'axios';

export type SessionRequestConfig = AxiosRequestConfig & {
  skipAuthRefresh?: boolean;
  sessionRetry?: boolean;
};

export interface SessionInterceptorOptions {
  refreshSession: () => Promise<void>;
  onSessionExpired?: () => void;
}
