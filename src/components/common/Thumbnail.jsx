import Box from '@mui/material/Box'
import { Icon } from './Icon'
import { thumbnailGradients } from '../../styles/tokens'
import { getCategoryIcon } from '../../utils/icons'
import styles from './Thumbnail.module.css'

/**
 * Capa do curso: gradiente determinístico + ícone da categoria.
 * `overlay` recebe badges posicionados por cima (duração, progresso…).
 */
export function Thumbnail({ course, ratio = '16 / 10', glyphSize = 46, radius = 0, overlay, sx }) {
  const [from, to] = thumbnailGradients[(course?.thumbnail ?? 0) % thumbnailGradients.length]

  return (
    <Box
      className={styles.thumb}
      sx={{
        aspectRatio: ratio,
        borderRadius: radius,
        backgroundImage: `linear-gradient(135deg, ${from} 0%, ${to} 100%)`,
        ...sx,
      }}
    >
      <Icon
        as={getCategoryIcon(course?.category?.icon)}
        className={styles.glyph}
        size={glyphSize}
        strokeWidth={1.6}
      />
      {overlay}
    </Box>
  )
}
