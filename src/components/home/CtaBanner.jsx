import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import { alpha } from '@mui/material/styles'
import { motion } from 'framer-motion'
import { Link as RouterLink } from 'react-router-dom'
import { LuArrowRight, LuMessagesSquare } from 'react-icons/lu'

import { fadeUp } from '../../utils/motion'

/** Chamada final da Home, convidando para a comunidade. */
export function CtaBanner() {
  return (
    <Box
      component={motion.section}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      sx={(theme) => ({
        position: 'relative',
        overflow: 'hidden',
        borderRadius: `${theme.custom.radii.xl}px`,
        px: { xs: 3, md: 7 },
        py: { xs: 5, md: 7 },
        textAlign: 'center',
        color: '#fff',
        backgroundImage: 'linear-gradient(135deg, #4F46E5 0%, #7C3AED 55%, #A855F7 100%)',
        boxShadow: `0 20px 60px ${alpha('#6366F1', 0.35)}`,
      })}
    >
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.16) 1px, transparent 1px)',
          backgroundSize: '18px 18px',
          opacity: 0.5,
          pointerEvents: 'none',
        }}
      />
      <Box sx={{ position: 'relative' }}>
        <Box sx={{ display: 'grid', placeItems: 'center', mb: 2 }}>
          <Box
            sx={{
              width: 48,
              height: 48,
              borderRadius: 3,
              display: 'grid',
              placeItems: 'center',
              bgcolor: alpha('#fff', 0.16),
              backdropFilter: 'blur(6px)',
            }}
          >
            <LuMessagesSquare size={22} />
          </Box>
        </Box>

        <Typography variant="h2" sx={{ fontSize: { xs: '1.75rem', md: '2.25rem' }, maxWidth: 620, mx: 'auto' }}>
          Estudar sozinho é mais difícil do que precisa ser
        </Typography>

        <Typography
          variant="body1"
          sx={{ mt: 2, maxWidth: 540, mx: 'auto', color: alpha('#fff', 0.85) }}
        >
          Nossa comunidade responde dúvidas, revisa portfólio e organiza grupos de estudo semanais.
          Chegue com uma pergunta e saia com três respostas melhores.
        </Typography>

        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={1.5}
          sx={{
            justifyContent: "center",
            mt: 4
          }}>
          <Button
            component={RouterLink}
            to="/forum"
            size="large"
            endIcon={<LuArrowRight size={16} />}
            sx={{
              bgcolor: '#fff',
              color: '#4F46E5',
              '&:hover': { bgcolor: alpha('#fff', 0.9) },
            }}
          >
            Entrar no fórum
          </Button>
          <Button
            component={RouterLink}
            to="/cursos"
            size="large"
            variant="outlined"
            sx={{
              color: '#fff',
              borderColor: alpha('#fff', 0.4),
              '&:hover': { borderColor: '#fff', bgcolor: alpha('#fff', 0.1) },
            }}
          >
            Ver todos os cursos
          </Button>
        </Stack>
      </Box>
    </Box>
  );
}
