export interface AppStorageKeys {
  locale: string;
  paletteMode: string;
}

export interface AppConfig {
  apiUrl: string;
  appTitle: string;
  isDev: boolean;
  storageKeys: AppStorageKeys;
}
