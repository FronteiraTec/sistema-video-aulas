import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import Chip from '@mui/material/Chip'
import { alpha } from '@mui/material/styles'
import { motion } from 'framer-motion'
import { Link as RouterLink } from 'react-router-dom'
import { LuPlay, LuArrowRight, LuSparkles, LuCircleCheck, LuFlame } from 'react-icons/lu'

import { Surface } from '../common/Surface'
import { UserAvatar } from '../common/UserAvatar'
import { ProgressBar } from '../common/ProgressBar'
import { Thumbnail } from '../common/Thumbnail'
import { fadeUp, stagger } from '../../utils/motion'
import { formatDuration } from '../../utils/format'

/** Prévia flutuante ao lado do texto — sugere o produto sem screenshot real. */
function HeroPreview({ course, stats }) {
  if (!course) return null

  return (
    <Box
      component={motion.div}
      initial={{ opacity: 0, y: 24, rotate: -1 }}
      animate={{ opacity: 1, y: 0, rotate: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
      sx={{ position: 'relative', display: { xs: 'none', md: 'block' } }}
    >
      <Surface padding={0} sx={{ overflow: 'hidden', boxShadow: (t) => t.custom.elevation.overlay }}>
        <Thumbnail course={course} ratio="16 / 9" glyphSize={52} />
        <Box sx={{ p: 2.5 }}>
          <Typography variant="h5" className="clamp-1">
            {course.title}
          </Typography>
          <Stack
            direction="row"
            spacing={1.25}
            sx={{
              alignItems: "center",
              mt: 1.5
            }}>
            <UserAvatar user={course.instructor} size={26} />
            <Typography
              variant="body2"
              noWrap
              sx={{
                color: "text.secondary",
                flex: 1
              }}>
              {course.instructor?.name}
            </Typography>
            <Typography variant="caption" sx={{
              color: "text.disabled"
            }}>
              {formatDuration(course.duration)}
            </Typography>
          </Stack>
          <ProgressBar value={stats.percent} label={`${stats.completed} de ${stats.total} aulas`} showValue sx={{ mt: 2 }} />
        </Box>
      </Surface>
      {/* Cartão flutuante de sequência */}
      <Surface
        component={motion.div}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.55, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        padding={2}
        sx={{
          // Ancorado sobre a capa (área sem conteúdo), não sobre o texto do card.
          position: 'absolute',
          top: -22,
          left: -38,
          boxShadow: (t) => t.custom.elevation.overlay,
          minWidth: 172,
        }}
      >
        <Stack direction="row" spacing={1.25} sx={{
          alignItems: "center"
        }}>
          <Box
            sx={(theme) => ({
              width: 34,
              height: 34,
              borderRadius: 2,
              display: 'grid',
              placeItems: 'center',
              color: 'secondary.main',
              bgcolor: alpha(theme.palette.secondary.main, 0.14),
            })}
          >
            <LuFlame size={17} />
          </Box>
          <Box>
            <Typography variant="h5" sx={{ lineHeight: 1 }}>
              12 dias
            </Typography>
            <Typography variant="caption" sx={{
              color: "text.secondary"
            }}>
              de sequência
            </Typography>
          </Box>
        </Stack>
      </Surface>
    </Box>
  );
}

/** Banner principal da Home. */
export function HeroBanner({ course, stats, onContinue }) {
  return (
    <Box
      component={motion.section}
      variants={stagger(0.08)}
      initial="hidden"
      animate="visible"
      sx={(theme) => ({
        position: 'relative',
        overflow: 'hidden',
        borderRadius: `${theme.custom.radii.xl}px`,
        border: '1px solid',
        borderColor: 'divider',
        bgcolor: 'background.paper',
        px: { xs: 3, md: 6 },
        py: { xs: 5, md: 8 },
        mb: { xs: 6, md: 9 },
      })}
    >
      {/* Halos de cor ao fundo */}
      <Box
        sx={{
          position: 'absolute',
          top: -160,
          right: -80,
          width: 460,
          height: 460,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(99,102,241,0.20), transparent 65%)',
          pointerEvents: 'none',
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          bottom: -200,
          left: -120,
          width: 420,
          height: 420,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(168,85,247,0.14), transparent 65%)',
          pointerEvents: 'none',
        }}
      />
      <Box
        sx={{
          position: 'relative',
          display: 'grid',
          gap: { xs: 5, md: 8 },
          gridTemplateColumns: { xs: '1fr', md: '1.15fr 0.85fr' },
          alignItems: 'center',
        }}
      >
        <Box>
          <Chip
            component={motion.div}
            variants={fadeUp}
            icon={<LuSparkles size={14} />}
            label="Novo módulo de Design Systems disponível"
            sx={(theme) => ({
              mb: 3,
              fontWeight: 600,
              color: 'primary.main',
              bgcolor: theme.custom.primarySoft,
              border: '1px solid',
              borderColor: alpha(theme.palette.primary.main, 0.2),
              '& .MuiChip-icon': { color: 'inherit' },
            })}
          />

          <Typography
            component={motion.h1}
            variants={fadeUp}
            variant="h1"
            sx={{ fontSize: { xs: '2.25rem', sm: '2.75rem', lg: '3.5rem' }, maxWidth: 620 }}
          >
            Aprenda design e código{' '}
            <Box
              component="span"
              sx={{
                backgroundImage: 'linear-gradient(120deg, #6366F1, #A855F7)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              com processo de verdade
            </Box>
          </Typography>

          <Typography
            component={motion.p}
            variants={fadeUp}
            variant="body1"
            sx={{
              color: "text.secondary",
              mt: 2.5,
              maxWidth: 520,
              fontSize: '1.0625rem'
            }}>
            Cursos em vídeo conduzidos por quem trabalha na área, com projetos reais, comunidade
            ativa e acompanhamento do seu progresso aula a aula.
          </Typography>

          <Stack component={motion.div} variants={fadeUp} direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ mt: 4 }}>
            <Button variant="contained" size="large" startIcon={<LuPlay size={16} />} onClick={onContinue}>
              Continuar assistindo
            </Button>
            <Button
              component={RouterLink}
              to="/cursos"
              variant="outlined"
              size="large"
              color="inherit"
              endIcon={<LuArrowRight size={16} />}
            >
              Explorar cursos
            </Button>
          </Stack>

          <Stack
            component={motion.div}
            variants={fadeUp}
            direction="row"
            spacing={3}
            useFlexGap
            sx={{
              flexWrap: "wrap",
              mt: 4
            }}>
            {['Acesso vitalício', 'Certificado ao concluir', 'Comunidade ativa'].map((item) => (
              <Stack key={item} direction="row" spacing={0.75} sx={{
                alignItems: "center"
              }}>
                <Box sx={{ color: 'success.main', display: 'grid', placeItems: 'center' }}>
                  <LuCircleCheck size={15} />
                </Box>
                <Typography variant="body2" sx={{
                  color: "text.secondary"
                }}>
                  {item}
                </Typography>
              </Stack>
            ))}
          </Stack>
        </Box>

        <HeroPreview course={course} stats={stats} />
      </Box>
    </Box>
  );
}
