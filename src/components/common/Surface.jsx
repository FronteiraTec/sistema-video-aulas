import Paper from '@mui/material/Paper'

/**
 * Cartão base da interface: fundo, borda discreta e sombra suave.
 * `interactive` adiciona o realce de hover usado em cards clicáveis.
 */
export function Surface({ interactive = false, padding = 3, radius = 'lg', sx, ...props }) {
  return (
    <Paper
      sx={[
        (theme) => ({
          p: padding,
          borderRadius: `${theme.custom.radii[radius]}px`,
          border: `1px solid ${theme.palette.divider}`,
          boxShadow: theme.custom.elevation.rest,
          transition: `box-shadow .25s ${theme.custom.transition}, border-color .25s ease, transform .25s ${theme.custom.transition}`,
        }),
        interactive &&
          ((theme) => ({
            cursor: 'pointer',
            '&:hover': {
              boxShadow: theme.custom.elevation.hover,
              borderColor: theme.custom.borderStrong,
              transform: 'translateY(-3px)',
            },
          })),
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
      {...props}
    />
  )
}
