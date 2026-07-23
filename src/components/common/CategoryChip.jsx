import Chip from '@mui/material/Chip'
import { alpha } from '@mui/material/styles'
import { Icon } from './Icon'
import { getCategoryIcon } from '../../utils/icons'

/**
 * Etiqueta de categoria. `selected` habilita o comportamento de filtro
 * (usado na página de Cursos e no Fórum).
 */
export function CategoryChip({ category, size = 'small', withIcon = false, selected, onClick, sx }) {
  const color = category?.color ?? '#6366F1'

  return (
    <Chip
      label={category?.name ?? 'Geral'}
      size={size}
      onClick={onClick}
      icon={
        withIcon ? (
          <Icon as={getCategoryIcon(category?.icon)} size={14} style={{ marginLeft: 8 }} />
        ) : undefined
      }
      sx={{
        fontWeight: 600,
        color: selected === false ? 'text.secondary' : color,
        bgcolor: selected === false ? 'transparent' : alpha(color, 0.12),
        border: '1px solid',
        borderColor: selected === false ? 'divider' : alpha(color, 0.2),
        '& .MuiChip-icon': { color: 'inherit' },
        ...(onClick && {
          cursor: 'pointer',
          transition: 'background-color .18s ease, border-color .18s ease, color .18s ease',
          '&:hover': { bgcolor: alpha(color, selected === false ? 0.08 : 0.18) },
        }),
        ...sx,
      }}
    />
  )
}
