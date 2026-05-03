import { baseColors, getBrandColors, getModeColors } from './colors';
import type { ThemeMode, ThemeTokens } from './types';

export const getSemanticTokens = (mode: ThemeMode): ThemeTokens['semantic'] => {
  const modeColors = getModeColors(mode);

  return {
    brand: {
      primary: getBrandColors(mode).primary,
      secondary: getBrandColors(mode).secondary,
    },
    text: {
      primary: modeColors.text.primary,
      secondary: modeColors.text.secondary,
    },
    surface: {
      canvas: modeColors.background.default,
      paper: modeColors.background.paper,
    },
    border: {
      subtle: baseColors.neutral[400],
    },
    state: {
      disabled: baseColors.neutral[400],
    },
    scrollbar: {
      track: baseColors.neutral[50],
      thumb: baseColors.neutral[400],
    },
  };
};
