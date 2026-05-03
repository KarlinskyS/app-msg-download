import { baseColors, getBrandColors, getModeColors } from './colors';
import type { ThemeTokens } from './types';

const paletteByMode: Record<ThemeTokens['mode'], ThemeTokens['palette']> = {
  light: {
    primary: { main: getBrandColors('light').primary },
    secondary: { main: getBrandColors('light').secondary },
    background: getModeColors('light').background,
    text: getModeColors('light').text,
    grey: {
      700: baseColors.neutral[700],
    },
  },
  dark: {
    primary: { main: getBrandColors('dark').primary },
    secondary: { main: getBrandColors('dark').secondary },
    background: getModeColors('dark').background,
    text: getModeColors('dark').text,
    grey: {
      700: baseColors.neutral[700],
    },
  },
};

export const baseTokens = {
  breakpoints: {
    values: {
      xs: 0,
      sm: 600,
      md: 960,
      lg: 1200,
      xl: 1440,
    },
  },
  shape: {
    borderRadius: 8,
  },
  typography: {
    htmlFontSize: 16,
    fontFamilyBase: ['Almoni', 'Arial', 'sans-serif'],
    fontFamilyHeading: ['Almoni', 'sans-serif'],
    fontWeight: {
      medium: 500,
      bold: 700,
      light: 200,
    },
    sizes: {
      subtitle1: '1.125rem',
      subtitle2: '1rem',
      body1: '1rem',
      body2: '0.875rem',
      caption: '0.75rem',
    },
    overline: {
      textTransform: 'uppercase',
    },
  },
  components: {
    controlHeight: 40,
    inputFontSize: '0.875rem',
    formLabelFontSize: '0.9rem',
    button: {
      height: 40,
      radius: 20,
      paddingX: 16,
      paddingY: 6,
    },
    dialog: {
      contentMinHeight: 150,
      contentMinWidth: 465,
      titleFontSize: '1.5rem',
      titleLetterSpacing: 1,
    },
    snackbar: {
      autoHideDuration: 20000,
      desktopOffset: {
        right: 304,
        left: 24,
      },
    },
    dataGrid: {
      resizeThrottleMs: 300,
    },
  },
} satisfies Omit<ThemeTokens, 'mode' | 'palette' | 'semantic'>;

export const getPaletteByMode = (mode: ThemeTokens['mode']): ThemeTokens['palette'] =>
  paletteByMode[mode];
