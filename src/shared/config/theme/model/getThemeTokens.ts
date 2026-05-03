import { baseTokens, getPaletteByMode } from './baseTokens';
import { getSemanticTokens } from './semanticTokens';
import type { ThemeTokens } from './types';

export const getThemeTokens = (mode: ThemeTokens['mode']): ThemeTokens => ({
  ...baseTokens,
  mode,
  palette: getPaletteByMode(mode),
  semantic: getSemanticTokens(mode),
});
