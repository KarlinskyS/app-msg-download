import type { ReactElement, ReactNode } from 'react';
import { createTheme, ThemeProvider as MuiThemeProvider } from '@mui/material';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render } from '@testing-library/react';
import { defaultLocale, getDesignTokens, locales } from '@shared/config';
import { createTranslator, getDirection, TranslationContext } from '../i18n';
import { DEFAULT_MODE, ThemeContext } from '../theme';

import type { RenderWithProvidersOptions, TestProvidersOptions } from './types';

const createTestQueryClient = () =>
  new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
      mutations: {
        retry: false,
      },
    },
  });

const createTestProviders = ({ locale, mode, queryClient }: TestProvidersOptions = {}) => {
  const resolvedLocale = locale ?? defaultLocale;
  const resolvedMode = mode ?? DEFAULT_MODE;
  const direction = getDirection(resolvedLocale);
  const t = createTranslator(resolvedLocale, defaultLocale, locales);
  const theme = createTheme(getDesignTokens(resolvedMode, direction));
  const client = queryClient ?? createTestQueryClient();

  return ({ children }: { children: ReactNode }) => (
    <TranslationContext.Provider
      value={{
        locale: resolvedLocale,
        direction,
        setLocale: () => {},
        t,
      }}
    >
      <ThemeContext.Provider
        value={{
          mode: resolvedMode,
          toggleTheme: () => {},
          theme,
        }}
      >
        <MuiThemeProvider theme={theme}>
          <QueryClientProvider client={client}>{children}</QueryClientProvider>
        </MuiThemeProvider>
      </ThemeContext.Provider>
    </TranslationContext.Provider>
  );
};

export const renderWithProviders = (ui: ReactElement, options: RenderWithProvidersOptions = {}) => {
  const { locale, mode, queryClient, ...renderOptions } = options;
  const Wrapper = createTestProviders({ locale, mode, queryClient });

  return render(ui, { wrapper: Wrapper, ...renderOptions });
};
