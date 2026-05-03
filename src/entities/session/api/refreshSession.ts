import type { AxiosInstance } from 'axios';
import { API_AUTH_REFRESH_PATH, type AuthRefreshResponseDto } from '@shared/api';
import type { SessionRequestConfig } from '../lib';

export const refreshSession = async (httpClient: AxiosInstance) => {
  const { data } = await httpClient.post<AuthRefreshResponseDto>(
    API_AUTH_REFRESH_PATH,
    null,
    {
      skipAuthRefresh: true,
    } satisfies SessionRequestConfig,
  );

  return data;
};
