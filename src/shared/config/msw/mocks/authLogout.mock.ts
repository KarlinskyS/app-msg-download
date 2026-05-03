import { http } from 'msw';
import { API_AUTH_LOGOUT_PATH } from '@shared/api';
import { mockedSuccessResponse } from '@shared/lib';

export const AuthLogoutMocked = http.post(API_AUTH_LOGOUT_PATH, async () => {
  return mockedSuccessResponse({
    body: { status: 'ok' },
    delayValue: 200,
  });
});
