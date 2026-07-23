import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { alpha } from '@mui/material/styles'
import { motion } from 'framer-motion'

/**
 * Barra de progresso animada. Usamos Framer Motion em vez do LinearProgress
 * para controlar a curva de entrada e o gradiente.
 */
export function ProgressBar({ value = 0, height = 6, color, label, showValue = false, sx }) {
  const clamped = Math.min(100, Math.max(0, value))

  return (
    <Box sx={sx}>
      {(label || showValue) && (
        <Stack
          direction="row"
          sx={{
            justifyContent: "space-between",
            alignItems: "center",
            mb: 0.75
          }}>
          {label && (
            <Typography
              variant="caption"
              sx={{
                color: "text.secondary",
                fontWeight: 500
              }}>
              {label}
            </Typography>
          )}
          {showValue && (
            <Typography variant="caption" color={clamped === 100 ? 'success.main' : 'text.primary'} sx={{
              fontWeight: 700
            }}>
              {Math.round(clamped)}%
            </Typography>
          )}
        </Stack>
      )}
      <Box
        role="progressbar"
        aria-valuenow={Math.round(clamped)}
        aria-valuemin={0}
        aria-valuemax={100}
        sx={(theme) => ({
          height,
          borderRadius: 999,
          overflow: 'hidden',
          bgcolor: alpha(theme.palette.text.secondary, 0.14),
        })}
      >
        <Box
          component={motion.div}
          initial={{ width: 0 }}
          animate={{ width: `${clamped}%` }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          sx={(theme) => {
            const base = color ?? (clamped === 100 ? theme.palette.success.main : theme.palette.primary.main)
            return {
              height: '100%',
              borderRadius: 999,
              backgroundImage: `linear-gradient(90deg, ${alpha(base, 0.85)}, ${base})`,
            }
          }}
        />
      </Box>
    </Box>
  );
}
