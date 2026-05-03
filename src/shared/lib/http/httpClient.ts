import axios, { isAxiosError, type AxiosError, type AxiosInstance, type InternalAxiosRequestConfig } from 'axios';
import { mapAxiosErrorToAppError, mapUnknownToAppError } from '../errors';

const RETRY_DELAYS_MS = [300, 800];
const MAX_RETRIES = RETRY_DELAYS_MS.length;
const DEFAULT_REQUEST_TIMEOUT_MS = 10_000;

interface CreateHttpClientOptions {
  baseURL: string;
  timeoutMs?: number;
}

type RetryableRequestConfig = InternalAxiosRequestConfig & {
  __retryCount?: number;
};

const isIdempotentMethod = (method?: string) => {
  const normalized = method?.toLowerCase();
  return normalized === 'get' || normalized === 'head';
};

const isRetryableError = (error: AxiosError) => {
  if (error.code === 'ECONNABORTED') {
    return true;
  }

  return !error.response;
};

const getRetryDelay = (retryCount: number) =>
  RETRY_DELAYS_MS[Math.min(retryCount - 1, RETRY_DELAYS_MS.length - 1)];

const delay = (ms: number) =>
  new Promise<void>((resolve) => {
    setTimeout(resolve, ms);
  });

const attachErrorInterceptors = (client: AxiosInstance) => {
  client.interceptors.response.use(
    (response) => response,
    async (error: unknown) => {
      if (isAxiosError(error)) {
        const axiosError = error as AxiosError;
        const config = axiosError.config as RetryableRequestConfig | undefined;

        if (config && isIdempotentMethod(config.method) && isRetryableError(axiosError)) {
          const retryCount = config.__retryCount ?? 0;

          if (retryCount < MAX_RETRIES) {
            config.__retryCount = retryCount + 1;
            await delay(getRetryDelay(config.__retryCount));
            return client.request(config);
          }
        }

        return Promise.reject(mapAxiosErrorToAppError(axiosError));
      }

      return Promise.reject(mapUnknownToAppError(error));
    },
  );
};

export const createHttpClient = ({ baseURL, timeoutMs = DEFAULT_REQUEST_TIMEOUT_MS }: CreateHttpClientOptions) => {
  const client = axios.create({
    baseURL,
    withCredentials: true,
    headers: {
      'Content-Type': 'application/json',
    },
    timeout: timeoutMs,
  });

  attachErrorInterceptors(client);

  return client;
};
