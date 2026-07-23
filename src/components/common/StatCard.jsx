import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { alpha } from '@mui/material/styles'
import { motion } from 'framer-motion'
import { LuTrendingUp } from 'react-icons/lu'
import { Surface } from './Surface'
import { Icon } from './Icon'
import { fadeUp } from '../../utils/motion'
import { formatStatValue } from '../../utils/format'
import { getStatIcon } from '../../utils/icons'

/**
 * Cartão de métrica: número em destaque, rótulo e variação opcional.
 * `value` já pode vir formatado (string) ou como número + `format`.
 */
export function StatCard({ label, value, format, suffix, prefix, trend, icon, color, hint }) {
  const displayValue = typeof value === 'number' ? formatStatValue(value, format) : value

  return (
    <Surface component={motion.div} variants={fadeUp} padding={2.5}>
      <Stack
        direction="row"
        spacing={1}
        sx={{
          justifyContent: "space-between",
          alignItems: "flex-start"
        }}>
        <Box
          sx={(theme) => ({
            width: 38,
            height: 38,
            borderRadius: `${theme.custom.radii.sm + 2}px`,
            display: 'grid',
            placeItems: 'center',
            color: color ?? theme.palette.primary.main,
            bgcolor: alpha(color ?? theme.palette.primary.main, 0.12),
          })}
        >
          <Icon as={getStatIcon(icon)} size={18} />
        </Box>

        {typeof trend === 'number' && (
          <Stack
            direction="row"
            spacing={0.5}
            sx={{
              alignItems: "center",
              color: trend >= 0 ? 'success.main' : 'error.main'
            }}>
            <LuTrendingUp size={13} style={{ transform: trend >= 0 ? 'none' : 'scaleY(-1)' }} />
            <Typography variant="caption" sx={{
              fontWeight: 600
            }}>
              {trend >= 0 ? '+' : ''}
              {trend}%
            </Typography>
          </Stack>
        )}
      </Stack>
      <Typography variant="h3" component="p" sx={{ mt: 2, letterSpacing: '-0.03em' }}>
        {prefix}
        {displayValue}
        {suffix && (
          <Typography
            component="span"
            variant="h5"
            sx={{
              color: "text.secondary",
              ml: 0.25
            }}>
            {suffix}
          </Typography>
        )}
      </Typography>
      <Typography
        variant="body2"
        sx={{
          color: "text.secondary",
          mt: 0.5
        }}>
        {label}
      </Typography>
      {hint && (
        <Typography
          variant="caption"
          sx={{
            color: "text.disabled",
            display: 'block',
            mt: 0.75
          }}>
          {hint}
        </Typography>
      )}
    </Surface>
  );
}
