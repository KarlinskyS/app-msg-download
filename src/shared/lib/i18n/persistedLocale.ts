import type { LocaleKey } from '@shared/config';
import { isLocale } from './isLocale';

interface PersistLocaleOptions {
  logErrors?: boolean;
}

export const readStoredLocale = (storageKey: string, fallback: LocaleKey): LocaleKey => {
  if (typeof window === 'undefined') {
    return fallback;
  }

  try {
    const storedLocale = window.localStorage.getItem(storageKey);
    return storedLocale && isLocale(storedLocale) ? storedLocale : fallback;
  } catch {
    return fallback;
  }
};

export const persistLocale = (
  storageKey: string,
  locale: LocaleKey,
  options: PersistLocaleOptions = {},
): void => {
  if (typeof window === 'undefined') {
    return;
  }

  try {
    window.localStorage.setItem(storageKey, locale);
  } catch {
    if (options.logErrors) {
      console.warn('Failed to persist locale in localStorage');
    }
  }
};
