import type { ApiErrorCode, ApiErrorDto } from '@shared/api';

export type AppError =
  | { type: 'timeout'; originalError?: unknown }
  | { type: 'network'; originalError?: unknown }
  | {
      type: 'http';
      status: number;
      code?: ApiErrorCode;
      message?: string;
      details?: ApiErrorDto['details'];
      originalError?: unknown;
    }
  | { type: 'unknown'; originalError?: unknown };

export const isAppError = (error: unknown): error is AppError => {
  if (!error || typeof error !== 'object') {
    return false;
  }

  const type = (error as { type?: string }).type;
  return type === 'timeout' || type === 'network' || type === 'http' || type === 'unknown';
};
