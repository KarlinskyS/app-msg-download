import { alpha, type Theme, type ThemeOptions } from '@mui/material';
import type { ThemeTokens } from '../model';

export const mapTokensToMuiThemeOptions = (
  tokens: ThemeTokens,
  direction: 'ltr' | 'rtl',
): ThemeOptions => {
  const { palette, typography, semantic, components } = tokens;

  return {
    direction,
    breakpoints: tokens.breakpoints,
    shape: tokens.shape,
    typography: {
      htmlFontSize: typography.htmlFontSize,
      fontFamily: typography.fontFamilyBase.join(','),
      fontWeightMedium: typography.fontWeight.medium,
      fontWeightBold: typography.fontWeight.bold,
      h1: {
        fontFamily: typography.fontFamilyHeading.join(','),
        fontWeight: typography.fontWeight.light,
      },
      h2: {
        fontFamily: typography.fontFamilyHeading.join(','),
      },
      h3: {
        fontFamily: typography.fontFamilyHeading.join(','),
      },
      h4: {
        fontFamily: typography.fontFamilyHeading.join(','),
      },
      h5: {
        fontFamily: typography.fontFamilyHeading.join(','),
      },
      h6: {
        fontFamily: typography.fontFamilyHeading.join(','),
        fontWeight: typography.fontWeight.medium,
      },
      subtitle1: {
        fontFamily: typography.fontFamilyHeading.join(','),
        fontSize: typography.sizes.subtitle1,
        fontWeight: typography.fontWeight.medium,
      },
      subtitle2: {
        fontFamily: typography.fontFamilyHeading.join(','),
        fontSize: typography.sizes.subtitle2,
        fontWeight: typography.fontWeight.medium,
      },
      body1: {
        fontSize: typography.sizes.body1,
      },
      body2: {
        fontSize: typography.sizes.body2,
      },
      overline: {
        textTransform: typography.overline.textTransform,
      },
      caption: {
        fontSize: typography.sizes.caption,
      },
    },
    palette: {
      mode: tokens.mode,
      ...palette,
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: (theme) => ({
          body: { backgroundColor: theme.palette.background.default },
          '::-webkit-scrollbar-track': {
            boxShadow: 'none',
            borderRadius: 0,
            backgroundColor: semantic.scrollbar.track,
          },
          '::-webkit-scrollbar': {
            width: 6,
            marginLeft: 5,
            backgroundColor: semantic.scrollbar.track,
          },
          '::-webkit-scrollbar-thumb': {
            borderRadius: 0,
            boxShadow: 'none',
            backgroundColor: semantic.scrollbar.thumb,
          },
        }),
      },
      MuiTextField: {
        defaultProps: {
          variant: 'outlined',
          margin: 'none',
          size: 'small',
        },
      },
      MuiPickersTextField: {
        defaultProps: {
          variant: 'outlined',
          margin: 'none',
          size: 'small',
        },
      },
      MuiInputBase: {
        styleOverrides: {
          root: () => ({
            minHeight: components.controlHeight,
            fontSize: components.inputFontSize,
          }),
        },
      },
      MuiPickersInputBase: {
        styleOverrides: {
          root: () => ({
            minHeight: components.controlHeight,
            fontSize: components.inputFontSize,
          }),
        },
      },
      MuiFormLabel: {
        styleOverrides: {
          root: () => ({
            fontSize: components.formLabelFontSize,
          }),
        },
      },
      MuiButton: {
        styleOverrides: {
          root: ({ theme }) => ({
            paddingTop: components.button.paddingY,
            paddingBottom: components.button.paddingY,
            paddingLeft: components.button.paddingX,
            paddingRight: components.button.paddingX,
            height: components.button.height,
            borderRadius: components.button.radius,
            textTransform: 'initial',
            '&.MuiButton-contained.Mui-disabled': {
              backgroundColor: semantic.state.disabled,
              color: theme.palette.primary.contrastText,
            },
            '&.MuiButton-text.Mui-disabled': {
              color: semantic.state.disabled,
            },
            '& + .MuiBadge-badge': {
              top: 4,
              left: 4,
            },
            variant: [
              {
                props: { variant: 'text' },
                style: {
                  color: semantic.brand.primary,
                  '&:hover': {
                    background: alpha(theme.palette.secondary.main, 0.15),
                  },
                },
              },
              {
                props: { variant: 'outlined' },
                style: {
                  color: theme.palette.text.primary,
                  borderColor: semantic.brand.secondary,
                },
              },
            ],
          }),
        },
        defaultProps: {
          disableElevation: true,
        },
      },
      MuiIconButton: {
        styleOverrides: {
          root: ({ theme }) => ({
            textTransform: 'initial',
            variants: [
              {
                props: { color: 'secondary' },
                style: {
                  backgroundColor: theme.palette.secondary.main,
                  color: theme.palette.secondary.contrastText,
                  '&:hover': {
                    backgroundColor: theme.palette.secondary.dark,
                  },
                },
              },
            ],
          }),
        },
      },
      MuiMenuItem: {
        styleOverrides: {
          root: ({ theme }) => ({
            color: theme.palette.grey[700],
            padding: theme.spacing(1, 2),
            fontSize: components.inputFontSize,
            '& .MuiListItemText-root': {
              fontSize: components.inputFontSize,
            },
            '& .MuiSvgIcon-root': {
              width: 20,
              height: 20,
            },
          }),
        },
      },
      MuiDialogTitle: {
        styleOverrides: {
          root: ({ theme }) => ({
            padding: theme.spacing(2, 3),
            fontSize: components.dialog.titleFontSize,
            fontWeight: 'lighter',
            letterSpacing: components.dialog.titleLetterSpacing,
            color: theme.palette.grey[700],
          }),
        },
      },
      MuiDialogContent: {
        styleOverrides: {
          root: ({ theme }) => ({
            padding: theme.spacing(2, 3),
            borderColor: theme.palette.primary.main,
            minHeight: components.dialog.contentMinHeight,
            minWidth: components.dialog.contentMinWidth,
          }),
        },
      },
      MuiDialogContentText: {
        styleOverrides: {
          root: {
            textAlign: 'center',
          },
        },
      },
      MuiDialogActions: {
        styleOverrides: {
          root: ({ theme }) => ({
            padding: theme.spacing(1.5, 3),
          }),
        },
      },
      MuiDivider: {
        styleOverrides: {
          root: ({ theme }) => ({
            borderColor: theme.palette.divider,
          }),
        },
      },
      MuiSnackbar: {
        styleOverrides: {
          root: ({
            theme,
            ownerState,
          }: {
            theme: Theme;
            ownerState: { anchorOrigin?: { horizontal?: string } };
          }) => {
            const isCentered = ownerState.anchorOrigin?.horizontal === 'center';

            if (isCentered) {
              return {};
            }

            return {
              [theme.breakpoints.up('md')]: {
                right: components.snackbar.desktopOffset.right,
                left: components.snackbar.desktopOffset.left,
              },
            };
          },
        },
        defaultProps: {
          autoHideDuration: components.snackbar.autoHideDuration,
        },
      },
      MuiAlert: {
        styleOverrides: {
          root: ({ theme }) => ({
            width: '100%',
            height: components.controlHeight,
            paddingTop: 4,
            paddingBottom: 4,
            alignItems: 'center',
            '& .MuiAlert-message': {
              padding: 0,
              lineHeight: 1.5,
            },
            '& .MuiAlert-action': {
              paddingTop: 0,
            },
            variants: [
              {
                props: { severity: 'info' },
                style: {
                  backgroundColor: theme.palette.info.light,
                },
              },
              {
                props: { severity: 'error' },
                style: {
                  backgroundColor: theme.palette.error.light,
                },
              },
              {
                props: { severity: 'success' },
                style: {
                  backgroundColor: theme.palette.success.light,
                },
              },
            ],
          }),
        },
      },
      MuiToggleButton: {
        styleOverrides: {
          root: ({ theme }) => ({
            textTransform: 'none',
            borderColor: alpha(theme.palette.primary.main, 0.65),
            height: components.controlHeight,
            lineHeight: 1.7,
            borderRadius: components.button.radius,
            paddingTop: components.button.paddingY,
            paddingBottom: components.button.paddingY,
            paddingRight: components.button.paddingX,
            paddingLeft: components.button.paddingX,
            color: theme.palette.primary.main,
            '&: hover': {
              background: alpha(theme.palette.primary.main, 0.15),
            },
            '&.Mui-selected': {
              background: theme.palette.primary.main,
              color: theme.palette.primary.contrastText,
              '&: hover': {
                background: theme.palette.primary.dark,
              },
            },
          }),
        },
      },
      MuiDataGrid: {
        defaultProps: {
          density: 'compact',
          checkboxSelection: false,
          disableColumnMenu: true,
          disableRowSelectionOnClick: true,
          disableColumnReorder: true,
          disableColumnResize: true,
          resizeThrottleMs: components.dataGrid.resizeThrottleMs,
        },
        styleOverrides: {
          root: ({ theme }: { theme: Theme }) => ({
            border: 0,
            borderRadius: 0,
            '& .MuiDataGrid-columnHeader': {
              backgroundColor: theme.palette.primary.light,
            },
            '& .MuiDataGrid-columnHeaderTitle': {
              fontWeight: 700,
            },
            '& .MuiDataGrid-cell': {
              textAlign: 'left',
            },
            '& .MuiDataGrid-footerContainer': {
              justifyContent: 'center',
            },
            '& .MuiTablePagination-displayedRows': { margin: 0 },
            '& .MuiTablePagination-spacer': { flex: 0 },
            '& .MuiTablePagination-toolbar': { justifyContent: 'center' },
          }),
        },
      },
    },
  };
};
