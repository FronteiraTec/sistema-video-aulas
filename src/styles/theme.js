import { createTheme, alpha } from '@mui/material/styles'
import { palettes, radii, elevations, layout } from './tokens'

const SANS = '"Inter", system-ui, -apple-system, "Segoe UI", sans-serif'
const DISPLAY = '"Plus Jakarta Sans", "Inter", system-ui, sans-serif'

/** MUI exige exatamente 25 níveis; usamos poucos valores realmente distintos. */
const buildShadows = (mode) => {
  const { rest, hover, overlay } = elevations[mode]
  return ['none', rest, rest, hover, hover, ...Array(20).fill(overlay)]
}

export const createAppTheme = (mode = 'light') => {
  const c = palettes[mode]
  const isDark = mode === 'dark'

  return createTheme({
    palette: {
      mode,
      primary: { main: c.primary, dark: c.primaryHover, contrastText: '#FFFFFF' },
      secondary: { main: isDark ? '#E5A93A' : '#D98A0B' },
      success: { main: c.success },
      warning: { main: c.warning },
      error: { main: c.error },
      info: { main: c.info },
      background: { default: c.bg, paper: c.paper },
      text: { primary: c.textPrimary, secondary: c.textSecondary },
      divider: c.border,
    },

    shape: { borderRadius: radii.md },
    shadows: buildShadows(mode),

    typography: {
      fontFamily: SANS,
      h1: { fontFamily: DISPLAY, fontWeight: 800, fontSize: '2.75rem', letterSpacing: '-0.03em', lineHeight: 1.1 },
      h2: { fontFamily: DISPLAY, fontWeight: 700, fontSize: '2rem', letterSpacing: '-0.025em', lineHeight: 1.15 },
      h3: { fontFamily: DISPLAY, fontWeight: 700, fontSize: '1.5rem', letterSpacing: '-0.02em', lineHeight: 1.2 },
      h4: { fontFamily: DISPLAY, fontWeight: 700, fontSize: '1.25rem', letterSpacing: '-0.015em', lineHeight: 1.25 },
      h5: { fontFamily: DISPLAY, fontWeight: 600, fontSize: '1.0625rem', letterSpacing: '-0.01em' },
      h6: { fontFamily: DISPLAY, fontWeight: 600, fontSize: '0.9375rem', letterSpacing: '-0.005em' },
      subtitle1: { fontWeight: 600, fontSize: '0.9375rem' },
      subtitle2: { fontWeight: 600, fontSize: '0.8125rem', color: c.textSecondary },
      body1: { fontSize: '0.9375rem', lineHeight: 1.65 },
      body2: { fontSize: '0.875rem', lineHeight: 1.6 },
      caption: { fontSize: '0.75rem', lineHeight: 1.5 },
      overline: { fontSize: '0.6875rem', fontWeight: 700, letterSpacing: '0.08em', lineHeight: 1.4 },
      button: { fontWeight: 600, textTransform: 'none', letterSpacing: 0 },
    },

    /** Extensões próprias, acessíveis via theme.custom em qualquer componente. */
    custom: {
      radii,
      elevation: elevations[mode],
      layout,
      surface: c.paperAlt,
      borderStrong: c.borderStrong,
      primarySoft: c.primarySoft,
      transition: 'cubic-bezier(0.22, 1, 0.36, 1)',
    },

    components: {
      MuiCssBaseline: {
        styleOverrides: {
          '*, *::before, *::after': { boxSizing: 'border-box' },
          html: { WebkitFontSmoothing: 'antialiased', MozOsxFontSmoothing: 'grayscale' },
          body: { backgroundColor: c.bg, overflowX: 'hidden' },
          '::selection': { backgroundColor: alpha(c.primary, 0.22) },
          '*::-webkit-scrollbar': { width: 10, height: 10 },
          '*::-webkit-scrollbar-thumb': {
            backgroundColor: c.borderStrong,
            borderRadius: 999,
            border: `3px solid ${c.bg}`,
          },
          '*::-webkit-scrollbar-thumb:hover': { backgroundColor: c.textSecondary },
          '*::-webkit-scrollbar-track': { backgroundColor: 'transparent' },
          '@media (prefers-reduced-motion: reduce)': {
            '*': { animationDuration: '0.01ms !important', transitionDuration: '0.01ms !important' },
          },
        },
      },

      MuiPaper: {
        defaultProps: { elevation: 0 },
        styleOverrides: {
          root: { backgroundImage: 'none' },
          rounded: { borderRadius: radii.lg },
        },
      },

      MuiButton: {
        defaultProps: { disableElevation: true },
        styleOverrides: {
          root: {
            borderRadius: radii.sm + 2,
            padding: '9px 18px',
            transition: `background-color .18s ease, border-color .18s ease, transform .18s ${'cubic-bezier(0.22, 1, 0.36, 1)'}, box-shadow .18s ease`,
            '&:active': { transform: 'scale(0.98)' },
          },
          sizeSmall: { padding: '6px 14px', fontSize: '0.8125rem' },
          sizeLarge: { padding: '12px 24px', fontSize: '0.9375rem' },
          containedPrimary: {
            boxShadow: `0 1px 2px ${alpha(c.primary, 0.3)}`,
            '&:hover': { backgroundColor: c.primaryHover, boxShadow: `0 4px 14px ${alpha(c.primary, 0.35)}` },
          },
          outlined: {
            borderColor: c.border,
            '&:hover': { borderColor: c.borderStrong, backgroundColor: alpha(c.textPrimary, 0.03) },
          },
          text: { '&:hover': { backgroundColor: alpha(c.textPrimary, 0.04) } },
        },
      },

      MuiIconButton: {
        styleOverrides: {
          root: {
            borderRadius: radii.sm + 2,
            transition: 'background-color .18s ease, color .18s ease',
          },
        },
      },

      MuiChip: {
        styleOverrides: {
          root: { borderRadius: radii.pill, fontWeight: 500, fontSize: '0.8125rem' },
          outlined: { borderColor: c.border },
          sizeSmall: { height: 26 },
        },
      },

      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            borderRadius: radii.sm + 2,
            backgroundColor: isDark ? c.paperAlt : c.paper,
            '& fieldset': { borderColor: c.border, transition: 'border-color .18s ease' },
            '&:hover fieldset': { borderColor: c.borderStrong },
            '&.Mui-focused fieldset': { borderWidth: 1.5, borderColor: c.primary },
          },
          input: { fontSize: '0.9375rem' },
        },
      },

      MuiLinearProgress: {
        styleOverrides: {
          root: { height: 6, borderRadius: 999, backgroundColor: alpha(c.textSecondary, 0.16) },
          bar: { borderRadius: 999 },
        },
      },

      MuiTabs: {
        styleOverrides: {
          root: { minHeight: 44 },
          indicator: { height: 2, borderRadius: 2 },
        },
      },
      MuiTab: {
        styleOverrides: {
          root: {
            minHeight: 44,
            textTransform: 'none',
            fontWeight: 600,
            fontSize: '0.9375rem',
            padding: '0 4px',
            marginRight: 28,
            minWidth: 0,
            color: c.textSecondary,
            '&.Mui-selected': { color: c.textPrimary },
          },
        },
      },

      MuiTooltip: {
        styleOverrides: {
          tooltip: {
            backgroundColor: isDark ? '#2A2A32' : '#26262E',
            fontSize: '0.75rem',
            fontWeight: 500,
            borderRadius: radii.sm,
            padding: '6px 10px',
          },
          arrow: { color: isDark ? '#2A2A32' : '#26262E' },
        },
      },

      MuiMenu: {
        styleOverrides: {
          paper: {
            borderRadius: radii.md,
            border: `1px solid ${c.border}`,
            boxShadow: elevations[mode].overlay,
            marginTop: 6,
          },
          list: { padding: 6 },
        },
      },
      MuiMenuItem: {
        styleOverrides: {
          root: { borderRadius: radii.sm, fontSize: '0.875rem', padding: '8px 10px' },
        },
      },

      MuiDialog: {
        styleOverrides: {
          paper: { borderRadius: radii.xl, border: `1px solid ${c.border}` },
        },
      },
      MuiDrawer: {
        styleOverrides: { paper: { backgroundImage: 'none', borderColor: c.border } },
      },
      MuiDivider: { styleOverrides: { root: { borderColor: c.border } } },
      MuiAvatar: { styleOverrides: { root: { fontWeight: 600, fontSize: '0.875rem' } } },
      MuiSkeleton: {
        defaultProps: { animation: 'wave' },
        styleOverrides: { root: { backgroundColor: alpha(c.textSecondary, 0.12), borderRadius: radii.sm } },
      },
      MuiTypography: { defaultProps: { variantMapping: { subtitle1: 'div', subtitle2: 'div' } } },
    },
  })
}
