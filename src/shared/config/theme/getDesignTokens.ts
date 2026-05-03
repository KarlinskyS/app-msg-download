import type { PaletteMode, ThemeOptions } from '@mui/material';
import { mapTokensToMuiThemeOptions } from './lib/mapTokensToMuiThemeOptions';
import { getThemeTokens } from './model';

export function getDesignTokens(mode: PaletteMode, direction: 'ltr' | 'rtl'): ThemeOptions {
  return mapTokensToMuiThemeOptions(getThemeTokens(mode), direction);
}
