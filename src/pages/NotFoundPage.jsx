import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import { alpha } from '@mui/material/styles'
import { motion } from 'framer-motion'
import { Link as RouterLink } from 'react-router-dom'
import { LuCompass, LuArrowLeft, LuLibraryBig } from 'react-icons/lu'

import { PageTransition } from '../components/common/PageTransition'
import { scaleIn } from '../utils/motion'

export default function NotFoundPage() {
  return (
    <PageTransition maxWidth={620}>
      <Stack
        component={motion.div}
        variants={scaleIn}
        initial="hidden"
        animate="visible"
        spacing={3}
        sx={{
          alignItems: "center",
          textAlign: 'center',
          py: { xs: 8, md: 12 }
        }}>
        <Box
          sx={(theme) => ({
            width: 76,
            height: 76,
            borderRadius: '50%',
            display: 'grid',
            placeItems: 'center',
            color: 'primary.main',
            bgcolor: alpha(theme.palette.primary.main, 0.12),
          })}
        >
          <LuCompass size={34} />
        </Box>

        <Box>
          <Typography variant="h1" sx={{ fontSize: { xs: '2.5rem', md: '3rem' } }}>
            Página não encontrada
          </Typography>
          <Typography
            variant="body1"
            sx={{
              color: "text.secondary",
              mt: 2,
              maxWidth: 420,
              mx: 'auto'
            }}>
            O endereço que você acessou não existe ou foi movido. Que tal voltar ao catálogo e
            escolher um curso?
          </Typography>
        </Box>

        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
          <Button component={RouterLink} to="/" variant="contained" startIcon={<LuArrowLeft size={16} />}>
            Voltar ao início
          </Button>
          <Button
            component={RouterLink}
            to="/cursos"
            variant="outlined"
            color="inherit"
            startIcon={<LuLibraryBig size={16} />}
          >
            Ver cursos
          </Button>
        </Stack>
      </Stack>
    </PageTransition>
  );
}
