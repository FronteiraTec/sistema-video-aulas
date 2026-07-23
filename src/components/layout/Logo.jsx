import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { Link as RouterLink } from 'react-router-dom'
import { LuGraduationCap } from 'react-icons/lu'

/** Marca da plataforma. `compact` mostra apenas o símbolo (sidebar recolhida). */
export function Logo({ compact = false }) {
  return (
    <Stack
      component={RouterLink}
      to="/"
      direction="row"
      spacing={1.25}
      aria-label="Aula — página inicial"
      sx={{
        alignItems: "center",
        minWidth: 0
      }}>
      <Box
        sx={{
          width: 34,
          height: 34,
          flexShrink: 0,
          borderRadius: 2.25,
          display: 'grid',
          placeItems: 'center',
          color: '#fff',
          backgroundImage: 'linear-gradient(135deg, #6366F1, #A855F7)',
          boxShadow: '0 4px 12px rgba(99, 102, 241, 0.35)',
        }}
      >
        <LuGraduationCap size={19} />
      </Box>
      {!compact && (
        <Box sx={{ minWidth: 0 }}>
          <Typography variant="h5" sx={{ lineHeight: 1.1, letterSpacing: '-0.02em' }}>
            Aula
          </Typography>
          <Typography
            variant="caption"
            sx={{
              color: "text.secondary",
              display: 'block',
              lineHeight: 1
            }}>
            Escola de produto
          </Typography>
        </Box>
      )}
    </Stack>
  );
}
