export const errors = {
  unknown: 'Something went wrong.',
  network: 'Network error. Check your connection.',
  timeout: 'Request timeout. Try again.',
  unauthorized: 'You are not authorized.',
  forbidden: 'Access denied.',
  notFound: 'Not found.',
  validation: 'Validation error. Check the data.',
  businessRuleViolation: 'Action cannot be completed due to a business rule.',
  server: 'Server error. Try again later.',
} as const;
