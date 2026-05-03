import { API_ERROR_CODES, type ApiErrorDto } from '@shared/api';

const apiErrorCodeSet = new Set<string>(API_ERROR_CODES);

export const isApiErrorDto = (value: unknown): value is ApiErrorDto => {
  if (!value || typeof value !== 'object') {
    return false;
  }

  const candidate = value as {
    code?: unknown;
    message?: unknown;
    details?: unknown;
  };

  if (typeof candidate.code !== 'string' || !apiErrorCodeSet.has(candidate.code)) {
    return false;
  }

  if (typeof candidate.message !== 'string') {
    return false;
  }

  if (typeof candidate.details !== 'undefined') {
    if (!candidate.details || typeof candidate.details !== 'object' || Array.isArray(candidate.details)) {
      return false;
    }
  }

  return true;
};
