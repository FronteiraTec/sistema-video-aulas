import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'

/**
 * Linha de metadados com ícone (duração, número de aulas, avaliação…).
 * @param {{ icon: React.ComponentType, label: string, color?: string }[]} items
 */
export function MetaRow({ items = [], size = 14, spacing = 2, variant = 'caption', sx }) {
  return (
    <Stack
      direction="row"
      spacing={spacing}
      useFlexGap
      sx={[{
        alignItems: "center",
        flexWrap: "wrap"
      }, ...(Array.isArray(sx) ? sx : [sx])]}>
      {items.filter(Boolean).map(({ icon: Icon, label, color }) => (
        <Stack
          key={label}
          direction="row"
          spacing={0.625}
          sx={{
            alignItems: "center",
            color: color ?? 'text.secondary'
          }}>
          {Icon && <Icon size={size} style={{ flexShrink: 0 }} />}
          <Typography
            variant={variant}
            noWrap
            sx={{
              color: "inherit",
              fontWeight: 500
            }}>
            {label}
          </Typography>
        </Stack>
      ))}
    </Stack>
  );
}
