import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import { alpha } from '@mui/material/styles'
import { motion } from 'framer-motion'
import { LuTriangleAlert, LuRotateCcw } from 'react-icons/lu'
import { scaleIn } from '../../../utils/motion'

/** Estado de erro com ação de nova tentativa. */
export function ErrorState({ error, onRetry, title, compact = false }) {
  const isNotFound = error?.status === 404

  return (
    <Stack
      component={motion.div}
      variants={scaleIn}
      initial="hidden"
      animate="visible"
      spacing={2}
      sx={{
        alignItems: "center",
        py: compact ? 5 : 8,
        px: 3,
        textAlign: 'center'
      }}>
      <Box
        sx={(theme) => ({
          width: compact ? 48 : 64,
          height: compact ? 48 : 64,
          borderRadius: '50%',
          display: 'grid',
          placeItems: 'center',
          color: 'error.main',
          bgcolor: alpha(theme.palette.error.main, 0.1),
        })}
      >
        <LuTriangleAlert size={compact ? 22 : 28} />
      </Box>
      <Box>
        <Typography variant={compact ? 'subtitle1' : 'h5'}>
          {title ?? (isNotFound ? 'Não encontramos esta página' : 'Algo deu errado')}
        </Typography>
        <Typography
          variant="body2"
          sx={{
            color: "text.secondary",
            mt: 0.75,
            maxWidth: 400,
            mx: 'auto'
          }}>
          {error?.message ?? 'Tente novamente em alguns instantes.'}
        </Typography>
      </Box>
      {onRetry && !isNotFound && (
        <Button variant="outlined" size="small" startIcon={<LuRotateCcw size={15} />} onClick={onRetry}>
          Tentar novamente
        </Button>
      )}
    </Stack>
  );
}
