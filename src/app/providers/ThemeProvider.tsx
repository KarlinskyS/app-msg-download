import { createTheme, CssBaseline, ThemeProvider as MuiThemeProvider } from '@mui/material';
import { appConfig } from '@app/config';
import { getDesignTokens } from '@shared/config';
import {
  DEFAULT_MODE,
  persistThemeMode,
  readStoredThemeMode,
  ThemeContext,
  useTranslation,
} from '@shared/lib';
import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { ThemeMode } from '@shared/lib';

const paletteModeStorageKey = appConfig.storageKeys.paletteMode;

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [mode, setMode] = useState<ThemeMode>(() =>
    readStoredThemeMode(paletteModeStorageKey, DEFAULT_MODE),
  );
  const { direction } = useTranslation();

  const toggleTheme = useCallback(() => {
    setMode((prevMode) => (prevMode === 'light' ? 'dark' : 'light'));
  }, []);

  useEffect(() => {
    persistThemeMode(paletteModeStorageKey, mode, { logErrors: appConfig.isDev });
    document.documentElement.setAttribute('data-theme', mode);
  }, [mode]);

  const theme = useMemo(
    () =>
      createTheme({
        ...getDesignTokens(mode, direction),
      }),
    [mode, direction],
  );
  const themeValue = useMemo(
    () => ({
      mode,
      toggleTheme,
      theme,
    }),
    [mode, toggleTheme, theme],
  );

  return (
    <ThemeContext.Provider value={themeValue}>
      <MuiThemeProvider theme={theme}>
        <CssBaseline enableColorScheme />

        {children}
      </MuiThemeProvider>
    </ThemeContext.Provider>
  );
};
