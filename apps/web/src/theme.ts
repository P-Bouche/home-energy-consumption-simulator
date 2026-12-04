import { createTheme, type Shadows } from '@mui/material/styles';

/**
 * The single MUI theme of the web app (visual redesign, "Carnet énergétique").
 *
 * Design tokens:
 * - Paper `#f6f3ec` app background, card `#fffdf8` surfaces, ink `#182b26`
 *   text — a warm paper ledger instead of a cold grey dashboard.
 * - Pine `#1c5a4a` primary (deep, calm) and amber `#c25e1e` secondary accent
 *   (energy) — never the default MUI blue/purple.
 * - Fraunces (variable serif) for display headings and the wordmark,
 *   Inter for UI and body — loaded in index.html with system fallbacks.
 * - Radius 12 on surfaces, 999 on pills (tabs, chips); one soft warm shadow
 *   for elevation 1.
 * - Buttons keep their French label as-is (`textTransform: 'none'`).
 */

const DISPLAY_FONT = [
  'Fraunces',
  'Georgia',
  '"Times New Roman"',
  'serif'
].join(',');

const UI_FONT = [
  'Inter',
  '-apple-system',
  'BlinkMacSystemFont',
  '"Segoe UI"',
  'Roboto',
  '"Helvetica Neue"',
  'Arial',
  '"Noto Sans"',
  'sans-serif'
].join(',');

export const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#1c5a4a',
      light: '#3a7a68',
      dark: '#0f352c',
      contrastText: '#fdfbf5'
    },
    secondary: {
      main: '#c25e1e',
      light: '#dd8145',
      dark: '#96470f',
      contrastText: '#fff8f0'
    },
    info: {
      main: '#546e7a'
    },
    success: {
      main: '#2e7d32'
    },
    warning: {
      main: '#b26a00'
    },
    error: {
      main: '#b3372e'
    },
    background: {
      default: '#f6f3ec',
      paper: '#fffdf8'
    },
    text: {
      primary: '#182b26',
      secondary: '#5f6f66'
    },
    divider: '#e4ddcb'
  },
  shape: {
    borderRadius: 12
  },
  shadows: [
    'none',
    '0 1px 2px rgba(24, 43, 38, 0.06), 0 4px 14px rgba(24, 43, 38, 0.07)',
    '0 2px 4px rgba(24, 43, 38, 0.07), 0 10px 28px rgba(24, 43, 38, 0.10)',
    ...Array(22).fill('0 2px 4px rgba(24, 43, 38, 0.07), 0 10px 28px rgba(24, 43, 38, 0.10)')
  ] as Shadows,
  typography: {
    fontFamily: UI_FONT,
    h1: { fontFamily: DISPLAY_FONT, fontWeight: 600, letterSpacing: '-0.01em' },
    h2: { fontFamily: DISPLAY_FONT, fontWeight: 600, letterSpacing: '-0.01em' },
    h3: { fontFamily: DISPLAY_FONT, fontWeight: 600 },
    h4: { fontFamily: DISPLAY_FONT, fontWeight: 600, letterSpacing: '-0.01em' },
    h5: { fontFamily: DISPLAY_FONT, fontWeight: 600 },
    h6: { fontFamily: DISPLAY_FONT, fontWeight: 600 },
    subtitle1: { fontWeight: 600 },
    button: { textTransform: 'none', fontWeight: 600 }
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: { backgroundColor: '#f6f3ec' },
        '::selection': { backgroundColor: 'rgba(28, 90, 74, 0.18)' }
      }
    },
    MuiPaper: {
      defaultProps: { elevation: 1 }
    },
    MuiAppBar: {
      styleOverrides: {
        root: ({ theme, ownerState }) =>
          ownerState.color === 'default' || ownerState.color === undefined
            ? {
                backgroundColor: theme.palette.background.paper,
                color: theme.palette.text.primary,
                borderBottom: `1px solid ${theme.palette.divider}`
              }
            : {}
      }
    },
    MuiAccordion: {
      defaultProps: { disableGutters: true },
      styleOverrides: {
        root: {
          '&::before': { display: 'none' },
          backgroundImage: 'none'
        }
      }
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          '&.MuiButton-containedPrimary': {
            boxShadow: '0 1px 2px rgba(15, 53, 44, 0.25)',
            '&:hover': { boxShadow: '0 3px 8px rgba(15, 53, 44, 0.30)' }
          }
        }
      }
    },
    MuiTabs: {
      styleOverrides: {
        root: () => ({
          minHeight: 44,
          backgroundColor: 'rgba(24, 43, 38, 0.06)',
          borderRadius: 999,
          padding: 4,
          display: 'inline-flex',
          width: 'fit-content',
          maxWidth: '100%'
        }),
        scroller: {
          '& .MuiTabs-flexContainer': { gap: 2 }
        },
        indicator: { display: 'none' }
      }
    },
    MuiTab: {
      styleOverrides: {
        root: ({ theme }) => ({
          textTransform: 'none',
          fontWeight: 600,
          minHeight: 36,
          borderRadius: 999,
          minWidth: 0,
          padding: '6px 16px',
          color: theme.palette.text.secondary,
          '&.Mui-selected': {
            backgroundColor: theme.palette.background.paper,
            color: theme.palette.primary.dark,
            boxShadow: '0 1px 3px rgba(24, 43, 38, 0.18)'
          }
        })
      }
    },
    MuiChip: {
      styleOverrides: {
        root: { borderRadius: 8, fontWeight: 600 }
      }
    },
    MuiAlert: {
      styleOverrides: {
        root: { borderRadius: 12 },
        standard: ({ theme, ownerState }) =>
          ownerState.severity === 'info'
            ? {
                backgroundColor: 'rgba(28, 90, 74, 0.08)',
                color: theme.palette.text.primary
              }
            : {}
      }
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: { borderRadius: 10 }
      }
    },
    MuiLinearProgress: {
      styleOverrides: {
        root: { borderRadius: 999, height: 6 }
      }
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: ({ theme }) => ({
          backgroundColor: theme.palette.primary.dark,
          borderRadius: 8,
          fontSize: 12
        })
      }
    },
    MuiDialog: {
      styleOverrides: {
        paper: { borderRadius: 16 }
      }
    },
    MuiLink: {
      styleOverrides: {
        root: ({ theme }) => ({ color: theme.palette.primary.main, fontWeight: 600 })
      }
    },
    MuiListItemButton: {
      styleOverrides: {
        root: { borderRadius: 8 }
      }
    }
  }
});
