import { initialFeature } from './initialFeature';
import { homePage } from './homePage';
import { languageSwitcher } from './languageSwitcher';
import { errors } from './errors';
import { errorPage } from './errorPage';
import { notFoundPage } from './notFoundPage';
import { secondPage } from './secondPage';
import { themeSwitcher } from './themeSwitcher';

export const he = {
  errors,
  errorPage,
  homePage,
  initialFeature,
  languageSwitcher,
  notFoundPage,
  secondPage,
  themeSwitcher,
} as const;
