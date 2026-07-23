import Box from '@mui/material/Box'
import { motion } from 'framer-motion'
import { stagger } from '../../utils/motion'

/**
 * Raiz de uma entrada escalonada.
 *
 * Cada bloco da página declara o seu próprio grupo em vez de existir um único
 * container por página: variantes do Framer Motion se propagam por toda a
 * árvore e, em telas densas, um stagger no topo acumula atraso em cascata e
 * deixa o conteúdo mais abaixo preso em `opacity: 0`.
 *
 * `whileInView` faz o bloco animar assim que entra na viewport — o que, para
 * conteúdo acima da dobra, é imediato.
 */
export function StaggerGroup({ delay = 0.06, sx, children, ...props }) {
  return (
    <Box
      component={motion.div}
      variants={stagger(delay)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
      sx={sx}
      {...props}
    >
      {children}
    </Box>
  )
}
