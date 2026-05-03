import { describe, expect, it } from 'vitest';
import { mapAppErrorToTranslationKey, type AppError } from '@shared/lib';

describe('mapAppErrorToTranslationKey', () => {
  it('returns timeout translation key when error type is timeout', () => {
    const error: AppError = { type: 'timeout' };

    expect(mapAppErrorToTranslationKey(error)).toBe('errors.timeout');
  });

  it('returns api translation key when http error has code', () => {
    const error: AppError = { type: 'http', status: 400, code: 'VALIDATION_ERROR' };

    expect(mapAppErrorToTranslationKey(error)).toBe('errors.validation');
  });

  it('returns status-based translation key when http error has no code', () => {
    const error: AppError = { type: 'http', status: 404 };

    expect(mapAppErrorToTranslationKey(error)).toBe('errors.notFound');
  });
});
