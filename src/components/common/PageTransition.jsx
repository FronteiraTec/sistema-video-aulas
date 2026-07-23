import Box from '@mui/material/Box'
import { motion } from 'framer-motion'
import { pageTransition } from '../../utils/motion'
import { layout } from '../../styles/tokens'

/**
 * Envolve o conteúdo de cada página: transição de entrada/saída e o container
 * de largura máxima.
 *
 * Deliberadamente não é um container de `stagger` — cada bloco declara o seu
 * com <StaggerGroup>, para o atraso não se acumular pela árvore inteira.
 */
export function PageTransition({ children, maxWidth = layout.contentMaxWidth, disableGutters = false, sx }) {
  return (
    <Box
      component={motion.main}
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
      sx={{
        width: '100%',
        maxWidth,
        mx: 'auto',
        px: disableGutters ? 0 : { xs: 2, sm: 3, lg: 4 },
        py: disableGutters ? 0 : { xs: 3, md: 4 },
        ...sx,
      }}
    >
      {children}
    </Box>
  )
}
