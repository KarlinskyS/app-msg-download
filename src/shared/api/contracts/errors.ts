export const API_ERROR_CODES = [
  'UNKNOWN',
  'VALIDATION_ERROR',
  'UNAUTHORIZED',
  'FORBIDDEN',
  'NOT_FOUND',
  'BUSINESS_RULE_VIOLATION',
] as const;

export type ApiErrorCode = (typeof API_ERROR_CODES)[number];

export interface ApiErrorDto {
  code: ApiErrorCode;
  message: string;
  details?: Record<string, string | number | boolean>;
}
