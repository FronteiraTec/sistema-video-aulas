import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { alpha } from '@mui/material/styles'
import { motion } from 'framer-motion'
import { Link as RouterLink } from 'react-router-dom'
import { LuArrowUpRight } from 'react-icons/lu'

import { Surface } from '../common/Surface'
import { Icon } from '../common/Icon'
import { getCategoryIcon } from '../../utils/icons'
import { fadeUp, stagger } from '../../utils/motion'
import { pluralize } from '../../utils/format'

function CategoryCard({ category }) {
  return (
    <Surface
      component={RouterLink}
      to={`/cursos?categoria=${category.slug}`}
      interactive
      padding={2.5}
      sx={{
        display: 'block',
        position: 'relative',
        overflow: 'hidden',
        height: '100%',
        '&:hover .cat-arrow': { opacity: 1, transform: 'none' },
        '&:hover .cat-glow': { opacity: 1 },
      }}
    >
      <Box
        className="cat-glow"
        sx={{
          position: 'absolute',
          top: -50,
          right: -50,
          width: 130,
          height: 130,
          borderRadius: '50%',
          opacity: 0,
          transition: 'opacity .35s ease',
          background: `radial-gradient(circle, ${alpha(category.color, 0.22)}, transparent 70%)`,
          pointerEvents: 'none',
        }}
      />
      <Stack
        direction="row"
        sx={{
          justifyContent: "space-between",
          alignItems: "flex-start"
        }}>
        <Box
          sx={{
            width: 42,
            height: 42,
            borderRadius: 2.5,
            display: 'grid',
            placeItems: 'center',
            color: category.color,
            bgcolor: alpha(category.color, 0.12),
          }}
        >
          <Icon as={getCategoryIcon(category.icon)} size={19} />
        </Box>

        <Box
          className="cat-arrow"
          sx={{
            color: 'text.disabled',
            opacity: 0,
            transform: 'translate(-4px, 4px)',
            transition: 'opacity .25s ease, transform .25s ease',
          }}
        >
          <LuArrowUpRight size={16} />
        </Box>
      </Stack>
      <Typography variant="subtitle1" sx={{ mt: 2 }} className="clamp-1">
        {category.name}
      </Typography>
      <Typography variant="caption" sx={{
        color: "text.secondary"
      }}>
        {pluralize(category.coursesCount, 'curso', 'cursos')}
      </Typography>
    </Surface>
  );
}

/** Grade de categorias — cada card leva à listagem já filtrada. */
export function CategoryGrid({ categories = [] }) {
  return (
    <Box
      component={motion.div}
      variants={stagger(0.05)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      sx={{
        display: 'grid',
        gap: 2,
        gridTemplateColumns: { xs: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' },
      }}
    >
      {categories.map((category) => (
        <Box key={category.id} component={motion.div} variants={fadeUp}>
          <CategoryCard category={category} />
        </Box>
      ))}
    </Box>
  )
}
