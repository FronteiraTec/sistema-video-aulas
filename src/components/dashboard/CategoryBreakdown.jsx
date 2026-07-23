import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { alpha } from '@mui/material/styles'
import { motion } from 'framer-motion'

import { Surface } from '../common/Surface'
import { fadeUp } from '../../utils/motion'
import { formatMinutes } from '../../utils/format'

/**
 * Tempo por área de estudo.
 *
 * Barras horizontais em um único tom: quem identifica cada linha é o rótulo à
 * esquerda, não a cor — então não há paleta categórica carregando informação.
 * O ponto colorido ao lado do nome apenas repete a cor que a categoria já tem
 * no restante do produto. Cada barra é rotulada diretamente com o seu valor.
 */
export function CategoryBreakdown({ data = [] }) {
  const max = Math.max(...data.map((item) => item.minutes), 1)
  const total = data.reduce((sum, item) => sum + item.minutes, 0)

  return (
    <Surface component={motion.div} variants={fadeUp}>
      <Typography variant="h5">Tempo por área</Typography>
      <Typography
        variant="body2"
        sx={{
          color: "text.secondary",
          mt: 0.5
        }}>
        {formatMinutes(total)} distribuídos entre {data.length} áreas
      </Typography>
      <Stack spacing={2.25} sx={{ mt: 3 }}>
        {data.map((item, index) => (
          <Box key={item.name}>
            <Stack
              direction="row"
              spacing={1}
              sx={{
                alignItems: "center",
                mb: 0.875
              }}>
              <Box sx={{ width: 8, height: 8, borderRadius: '2px', bgcolor: item.color, flexShrink: 0 }} />
              <Typography
                variant="body2"
                noWrap
                sx={{
                  color: "text.secondary",
                  flex: 1,
                  minWidth: 0
                }}>
                {item.name}
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  fontWeight: 700,
                  color: "text.primary",
                  flexShrink: 0
                }}>
                {formatMinutes(item.minutes)}
              </Typography>
            </Stack>

            <Box
              sx={(theme) => ({
                height: 8,
                borderRadius: '4px',
                overflow: 'hidden',
                bgcolor: alpha(theme.palette.text.secondary, 0.1),
              })}
            >
              <Box
                component={motion.div}
                initial={{ width: 0 }}
                whileInView={{ width: `${(item.minutes / max) * 100}%` }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                sx={{ height: '100%', borderRadius: '4px', bgcolor: 'primary.main' }}
              />
            </Box>
          </Box>
        ))}
      </Stack>
    </Surface>
  );
}
