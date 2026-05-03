import { homePage } from './homePage';
import { errors } from './errors';
import { errorPage } from './errorPage';
import { notFoundPage } from './notFoundPage';

export const he = {
  errors,
  errorPage,
  homePage,
  notFoundPage,
} as const;
