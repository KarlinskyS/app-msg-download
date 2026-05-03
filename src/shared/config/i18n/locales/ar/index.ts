import { homePage } from './homePage';
import { errors } from './errors';
import { errorPage } from './errorPage';
import { notFoundPage } from './notFoundPage';

export const ar = {
  errors,
  errorPage,
  homePage,
  notFoundPage,
} as const;
