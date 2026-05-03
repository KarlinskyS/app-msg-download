import type { ThemeMode } from './types';

export const baseColors = {
  brand: {
    light: {
      primary: '#1976d2',
      secondary: '#2e7d32',
    },
    dark: {
      primary: '#90caf9',
      secondary: '#a5d6a7',
    },
  },
  neutral: {
    50: '#f3f4f6',
    400: '#9ca3af',
    700: '#374151',
  },
  mode: {
    light: {
      background: {
        default: '#f5f5f5',
        paper: '#ffffff',
      },
      text: {
        primary: '#111827',
        secondary: '#4b5563',
      },
    },
    dark: {
      background: {
        default: '#0f172a',
        paper: '#111827',
      },
      text: {
        primary: '#f9fafb',
        secondary: '#cbd5f5',
      },
    },
  },
} as const;

export type BaseColors = typeof baseColors;

export const getModeColors = (mode: ThemeMode) => baseColors.mode[mode];
export const getBrandColors = (mode: ThemeMode) => baseColors.brand[mode];
