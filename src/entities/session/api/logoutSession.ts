import type { AxiosInstance } from 'axios';
import { API_AUTH_LOGOUT_PATH, type AuthLogoutResponseDto } from '@shared/api';
import type { SessionRequestConfig } from '../lib';

export const logoutSession = async (httpClient: AxiosInstance) => {
  const { data } = await httpClient.post<AuthLogoutResponseDto>(
    API_AUTH_LOGOUT_PATH,
    null,
    {
      skipAuthRefresh: true,
    } satisfies SessionRequestConfig,
  );

  return data;
};
