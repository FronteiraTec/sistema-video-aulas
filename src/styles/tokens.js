/**
 * Design tokens compartilhados entre o tema MUI e os CSS Modules.
 * Mantemos um único ponto de verdade para cor, raio e sombra.
 */

export const palettes = {
  light: {
    bg: '#F7F7F9',
    paper: '#FFFFFF',
    paperAlt: '#FBFBFC',
    border: '#EAEAEF',
    borderStrong: '#DEDEE5',
    textPrimary: '#17171C',
    textSecondary: '#6A6A76',
    primary: '#5B5BD6',
    primaryHover: '#4B4BC4',
    primarySoft: 'rgba(91, 91, 214, 0.08)',
    success: '#0E9F6E',
    warning: '#D98A0B',
    error: '#DC4C4C',
    info: '#2C82D6',
  },
  dark: {
    bg: '#0C0C0F',
    paper: '#141419',
    paperAlt: '#1A1A20',
    border: '#232329',
    borderStrong: '#2E2E36',
    textPrimary: '#EDEDF0',
    textSecondary: '#9A9AA6',
    primary: '#8080F5',
    primaryHover: '#9494FF',
    primarySoft: 'rgba(128, 128, 245, 0.14)',
    success: '#34C79B',
    warning: '#E5A93A',
    error: '#F0736B',
    info: '#5FA8EE',
  },
}

export const radii = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 22,
  pill: 999,
}

/** Sombras difusas e discretas — nada de "caixa preta" embaixo do card. */
export const elevations = {
  light: {
    rest: '0 1px 2px rgba(16, 16, 30, 0.04), 0 4px 12px rgba(16, 16, 30, 0.04)',
    hover: '0 2px 4px rgba(16, 16, 30, 0.05), 0 12px 28px rgba(16, 16, 30, 0.09)',
    overlay: '0 8px 16px rgba(16, 16, 30, 0.06), 0 24px 48px rgba(16, 16, 30, 0.12)',
  },
  dark: {
    rest: '0 1px 2px rgba(0, 0, 0, 0.4), 0 4px 12px rgba(0, 0, 0, 0.3)',
    hover: '0 2px 4px rgba(0, 0, 0, 0.5), 0 12px 28px rgba(0, 0, 0, 0.45)',
    overlay: '0 8px 16px rgba(0, 0, 0, 0.5), 0 24px 48px rgba(0, 0, 0, 0.55)',
  },
}

/** Gradientes determinísticos usados nas thumbnails dos cursos. */
export const thumbnailGradients = [
  ['#6366F1', '#A855F7'],
  ['#0EA5E9', '#22D3EE'],
  ['#F97316', '#FBBF24'],
  ['#10B981', '#34D399'],
  ['#EC4899', '#F472B6'],
  ['#8B5CF6', '#6366F1'],
  ['#14B8A6', '#0EA5E9'],
  ['#EF4444', '#F97316'],
]

export const layout = {
  sidebarWidth: 264,
  sidebarCollapsedWidth: 76,
  topbarHeight: 68,
  contentMaxWidth: 1320,
}
