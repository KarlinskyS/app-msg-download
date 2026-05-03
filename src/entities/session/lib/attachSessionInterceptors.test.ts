import axios from 'axios';
import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import { http, HttpResponse } from 'msw';
import { setupServer } from 'msw/node';
import { API_AUTH_REFRESH_PATH } from '@shared/api';
import { attachSessionInterceptors } from './attachSessionInterceptors';
import { refreshSession } from '../api';

const matchAnyOrigin = (path: string) => `*${path}`;

const server = setupServer(
  http.post(matchAnyOrigin(API_AUTH_REFRESH_PATH), () => {
    return HttpResponse.json({ status: 'ok' });
  }),
);

beforeAll(() => {
  server.listen({ onUnhandledRequest: 'error' });
});

afterEach(() => {
  server.resetHandlers();
});

afterAll(() => {
  server.close();
});

describe('attachSessionInterceptors', () => {
  it('refreshes session and retries a failed request once', async () => {
    let protectedCallCount = 0;

    server.use(
      http.get(matchAnyOrigin('/api/protected'), () => {
        protectedCallCount += 1;
        if (protectedCallCount === 1) {
          return new HttpResponse(null, { status: 401 });
        }

        return HttpResponse.json({ ok: true });
      }),
      http.options(matchAnyOrigin('/api/protected'), () => new HttpResponse(null, { status: 204 })),
    );

    const httpClient = axios.create({ baseURL: 'http://localhost' });
    const onSessionExpired = vi.fn();

    attachSessionInterceptors(httpClient, {
      refreshSession: async () => {
        await refreshSession(httpClient);
      },
      onSessionExpired,
    });

    const response = await httpClient.get<{ ok: boolean }>('/api/protected');

    expect(response.data.ok).toBe(true);
    expect(onSessionExpired).not.toHaveBeenCalled();
    expect(protectedCallCount).toBe(2);
  });

  it('calls onSessionExpired when refresh fails', async () => {
    server.use(
      http.get(matchAnyOrigin('/api/protected'), () => new HttpResponse(null, { status: 401 })),
      http.options(matchAnyOrigin('/api/protected'), () => new HttpResponse(null, { status: 204 })),
      http.post(matchAnyOrigin(API_AUTH_REFRESH_PATH), () => new HttpResponse(null, { status: 401 })),
    );

    const httpClient = axios.create({ baseURL: 'http://localhost' });
    const onSessionExpired = vi.fn();

    attachSessionInterceptors(httpClient, {
      refreshSession: async () => {
        await refreshSession(httpClient);
      },
      onSessionExpired,
    });

    await expect(httpClient.get('/api/protected')).rejects.toBeTruthy();
    expect(onSessionExpired).toHaveBeenCalledTimes(1);
  });
});
