export type ThemeMode = 'light' | 'dark';

export type ThemeTokens = {
  mode: ThemeMode;
  breakpoints: {
    values: {
      xs: number;
      sm: number;
      md: number;
      lg: number;
      xl: number;
    };
  };
  shape: {
    borderRadius: number;
  };
  typography: {
    htmlFontSize: number;
    fontFamilyBase: string[];
    fontFamilyHeading: string[];
    fontWeight: {
      medium: number;
      bold: number;
      light: number;
    };
    sizes: {
      subtitle1: string;
      subtitle2: string;
      body1: string;
      body2: string;
      caption: string;
    };
    overline: {
      textTransform: 'uppercase';
    };
  };
  palette: {
    primary: { main: string };
    secondary: { main: string };
    background: { default: string; paper: string };
    text: { primary: string; secondary: string };
    grey: { 700: string };
  };
  semantic: {
    brand: { primary: string; secondary: string };
    text: { primary: string; secondary: string };
    surface: { canvas: string; paper: string };
    border: { subtle: string };
    state: { disabled: string };
    scrollbar: { track: string; thumb: string };
  };
  components: {
    controlHeight: number;
    inputFontSize: string;
    formLabelFontSize: string;
    button: {
      height: number;
      radius: number;
      paddingX: number;
      paddingY: number;
    };
    dialog: {
      contentMinHeight: number;
      contentMinWidth: number;
      titleFontSize: string;
      titleLetterSpacing: number;
    };
    snackbar: {
      autoHideDuration: number;
      desktopOffset: {
        right: number;
        left: number;
      };
    };
    dataGrid: {
      resizeThrottleMs: number;
    };
  };
};
