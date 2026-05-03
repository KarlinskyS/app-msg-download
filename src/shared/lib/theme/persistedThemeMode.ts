import type { ThemeMode } from './types';
import { isThemeMode } from './consts';

interface PersistThemeModeOptions {
  logErrors?: boolean;
}

export const readStoredThemeMode = (storageKey: string, fallback: ThemeMode): ThemeMode => {
  if (typeof window === 'undefined') {
    return fallback;
  }

  try {
    const storedMode = window.localStorage.getItem(storageKey);
    return isThemeMode(storedMode) ? storedMode : fallback;
  } catch {
    return fallback;
  }
};

export const persistThemeMode = (
  storageKey: string,
  mode: ThemeMode,
  options: PersistThemeModeOptions = {},
): void => {
  if (typeof window === 'undefined') {
    return;
  }

  try {
    window.localStorage.setItem(storageKey, mode);
  } catch {
    if (options.logErrors) {
      console.warn('Failed to persist theme mode in localStorage');
    }
  }
};
