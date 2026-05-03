import type { QueryClient } from '@tanstack/react-query';
import type { RenderOptions } from '@testing-library/react';
import type { LocaleKey } from '@shared/config';
import type { ThemeMode } from '../theme';

export type TestProvidersOptions = {
  locale?: LocaleKey;
  mode?: ThemeMode;
  queryClient?: QueryClient;
};

export type RenderWithProvidersOptions = Omit<RenderOptions, 'wrapper'> & TestProvidersOptions;
