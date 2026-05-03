import type { AppConfig } from './types';

const getRequiredEnvValue = (name: 'VITE_API_URL' | 'VITE_APP_TITLE', value: string | undefined): string => {
  if (!value || value.trim().length === 0) {
    throw new Error(`[app/config] Missing required environment variable: ${name}`);
  }

  return value;
};

export const createAppConfig = (env: ImportMetaEnv): AppConfig => {
  const apiUrl = getRequiredEnvValue('VITE_API_URL', env.VITE_API_URL);
  const appTitle = getRequiredEnvValue('VITE_APP_TITLE', env.VITE_APP_TITLE);

  return {
    apiUrl,
    appTitle,
    isDev: env.DEV,
    storageKeys: {
      locale: `${appTitle}_locale`,
      paletteMode: `${appTitle}_palette_mode`,
    },
  };
};

export const appConfig = createAppConfig(import.meta.env);
