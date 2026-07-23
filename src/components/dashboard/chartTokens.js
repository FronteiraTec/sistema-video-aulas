import { alpha, useTheme } from '@mui/material/styles'

/**
 * Tokens compartilhados pelos gráficos.
 *
 * Todos os gráficos do dashboard são de série única: a cor não carrega
 * identidade, apenas destaca a marca contra a superfície. Por isso usamos um
 * único tom (o primário do tema), com contraste acima de 3:1 nos dois modos —
 * não há paleta categórica a validar.
 */
export function useChartTheme() {
  const theme = useTheme()

  return {
    series: theme.palette.primary.main,
    grid: alpha(theme.palette.text.secondary, 0.16),
    axisText: theme.palette.text.secondary,
    surface: theme.palette.background.paper,
    cursor: alpha(theme.palette.text.primary, 0.06),
    axis: {
      tick: { fill: theme.palette.text.secondary, fontSize: 12 },
      axisLine: false,
      tickLine: false,
    },
  }
}
