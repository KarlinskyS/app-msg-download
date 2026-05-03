import type { AppError } from './types';
import { isAppError } from './types';

export const mapUnknownToAppError = (error: unknown): AppError => {
  if (isAppError(error)) {
    return error;
  }

  return {
    type: 'unknown',
    originalError: error,
  };
};
