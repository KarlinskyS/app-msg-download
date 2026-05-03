import { http } from 'msw';
import { API_AUTH_REFRESH_PATH } from '@shared/api';
import { mockedSuccessResponse } from '@shared/lib';

export const AuthRefreshMocked = http.post(API_AUTH_REFRESH_PATH, async () => {
  return mockedSuccessResponse({
    body: { status: 'ok' },
    delayValue: 200,
  });
});
