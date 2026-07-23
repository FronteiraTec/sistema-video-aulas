import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { alpha, useTheme } from '@mui/material/styles'
import { motion } from 'framer-motion'
import { Surface } from './Surface'
import { ProgressBar } from './ProgressBar'
import { fadeUp } from '../../utils/motion'

/** Anel de progresso em SVG — mais compacto que um gráfico para um só valor. */
function ProgressRing({ value, size = 92, thickness = 8 }) {
  const theme = useTheme()
  const radius = (size - thickness) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference * (1 - Math.min(100, Math.max(0, value)) / 100)

  return (
    <Box sx={{ position: 'relative', width: size, height: size, flexShrink: 0 }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={thickness}
          stroke={alpha(theme.palette.text.secondary, 0.14)}
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={thickness}
          strokeLinecap="round"
          stroke={theme.palette.primary.main}
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
      <Box sx={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center' }}>
        <Typography variant="h4" component="span" sx={{ letterSpacing: '-0.03em' }}>
          {Math.round(value)}
          <Typography component="span" variant="body2" sx={{
            color: "text.secondary"
          }}>
            %
          </Typography>
        </Typography>
      </Box>
    </Box>
  );
}

/**
 * Resumo de progresso. Com `variant="ring"` mostra o anel; caso contrário,
 * uma lista de barras (usada em "Meu Aprendizado").
 */
export function ProgressCard({ title, description, value, variant = 'bar', items = [], footer }) {
  return (
    <Surface component={motion.div} variants={fadeUp}>
      <Typography variant="h5">{title}</Typography>
      {description && (
        <Typography
          variant="body2"
          sx={{
            color: "text.secondary",
            mt: 0.5
          }}>
          {description}
        </Typography>
      )}
      {variant === 'ring' ? (
        <Stack
          direction="row"
          spacing={3}
          sx={{
            alignItems: "center",
            mt: 2.5
          }}>
          <ProgressRing value={value ?? 0} />
          <Stack spacing={1.5} sx={{ flex: 1, minWidth: 0 }}>
            {items.map((item) => (
              <Stack key={item.label} direction="row" spacing={2} sx={{
                justifyContent: "space-between"
              }}>
                <Typography variant="body2" className="clamp-1" sx={{
                  color: "text.secondary"
                }}>
                  {item.label}
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    fontWeight: 600,
                    flexShrink: 0
                  }}>
                  {item.value}
                </Typography>
              </Stack>
            ))}
          </Stack>
        </Stack>
      ) : (
        <Stack spacing={2.25} sx={{ mt: 2.5 }}>
          {items.map((item) => (
            <ProgressBar
              key={item.label}
              label={item.label}
              value={item.value}
              color={item.color}
              showValue
            />
          ))}
        </Stack>
      )}
      {footer && <Box sx={{ mt: 2.5 }}>{footer}</Box>}
    </Surface>
  );
}
