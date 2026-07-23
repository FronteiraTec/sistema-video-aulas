import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import { alpha } from '@mui/material/styles'
import { motion } from 'framer-motion'
import { LuInbox } from 'react-icons/lu'
import { scaleIn } from '../../../utils/motion'

/**
 * Estado vazio genérico. Usado sempre que uma lista carrega com sucesso mas
 * não retorna nada — busca sem resultado, aula sem comentário, etc.
 */
export function EmptyState({
  icon: Icon = LuInbox,
  title = 'Nada por aqui ainda',
  description,
  actionLabel,
  onAction,
  compact = false,
}) {
  return (
    <Stack
      component={motion.div}
      variants={scaleIn}
      initial="hidden"
      animate="visible"
      spacing={compact ? 1.5 : 2}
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
          color: 'text.secondary',
          bgcolor: alpha(theme.palette.text.secondary, 0.08),
        })}
      >
        <Icon size={compact ? 22 : 28} />
      </Box>
      <Box>
        <Typography variant={compact ? 'subtitle1' : 'h5'}>{title}</Typography>
        {description && (
          <Typography
            variant="body2"
            sx={{
              color: "text.secondary",
              mt: 0.75,
              maxWidth: 380,
              mx: 'auto'
            }}>
            {description}
          </Typography>
        )}
      </Box>
      {actionLabel && onAction && (
        <Button variant="outlined" size="small" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </Stack>
  );
}
