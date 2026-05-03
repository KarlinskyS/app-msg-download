import type { ApiErrorCode } from '@shared/api';
import type { TranslationKey } from '@shared/config';
import type { AppError } from './types';

const apiErrorCodeToTranslationKey: Record<ApiErrorCode, TranslationKey> = {
  VALIDATION_ERROR: 'errors.validation',
  UNAUTHORIZED: 'errors.unauthorized',
  FORBIDDEN: 'errors.forbidden',
  NOT_FOUND: 'errors.notFound',
  BUSINESS_RULE_VIOLATION: 'errors.businessRuleViolation',
  UNKNOWN: 'errors.unknown',
};

const mapApiErrorCodeToTranslationKey = (code?: ApiErrorCode, status?: number): TranslationKey => {
  if (code) {
    return apiErrorCodeToTranslationKey[code];
  }

  if (status === 401) {
    return 'errors.unauthorized';
  }

  if (status === 403) {
    return 'errors.forbidden';
  }

  if (status === 404) {
    return 'errors.notFound';
  }

  if (typeof status === 'number' && status >= 500) {
    return 'errors.server';
  }

  return 'errors.unknown';
};

export const mapAppErrorToTranslationKey = (error: AppError): TranslationKey => {
  switch (error.type) {
    case 'timeout':
      return 'errors.timeout';
    case 'network':
      return 'errors.network';
    case 'http':
      return mapApiErrorCodeToTranslationKey(error.code, error.status);
    case 'unknown':
    default:
      return 'errors.unknown';
  }
};
