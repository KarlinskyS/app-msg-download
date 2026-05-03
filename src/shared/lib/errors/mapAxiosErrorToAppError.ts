import type { AxiosError } from 'axios';
import { isApiErrorDto } from './isApiErrorDto';
import type { AppError } from './types';

const isTimeoutError = (error: AxiosError) => error.code === 'ECONNABORTED';

export const mapAxiosErrorToAppError = (error: AxiosError): AppError => {
  if (isTimeoutError(error)) {
    return {
      type: 'timeout',
      originalError: error,
    };
  }

  if (!error.response) {
    return {
      type: 'network',
      originalError: error,
    };
  }

  const status = error.response.status ?? 0;
  const data = error.response.data;

  if (isApiErrorDto(data)) {
    return {
      type: 'http',
      status,
      code: data.code,
      message: data.message,
      details: data.details,
      originalError: error,
    };
  }

  return {
    type: 'http',
    status,
    originalError: error,
  };
};
