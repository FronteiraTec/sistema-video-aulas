import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import { Link as RouterLink } from 'react-router-dom'
import { LuArrowRight } from 'react-icons/lu'

/** Cabeçalho de seção com título, descrição opcional e ação à direita. */
export function SectionHeader({ overline, title, description, actionLabel, actionTo, action, sx }) {
  return (
    <Stack
      direction={{ xs: 'column', sm: 'row' }}
      spacing={2}
      sx={{
        justifyContent: "space-between",
        alignItems: { xs: 'flex-start', sm: 'flex-end' },
        mb: 3,
        ...sx
      }}>
      <Box sx={{ minWidth: 0 }}>
        {overline && (
          <Typography variant="overline" color="primary" sx={{ display: 'block', mb: 0.75 }}>
            {overline}
          </Typography>
        )}
        <Typography variant="h3" component="h2">
          {title}
        </Typography>
        {description && (
          <Typography
            variant="body2"
            sx={{
              color: "text.secondary",
              mt: 1,
              maxWidth: 620
            }}>
            {description}
          </Typography>
        )}
      </Box>
      {action ??
        (actionTo && (
          <Button
            component={RouterLink}
            to={actionTo}
            endIcon={<LuArrowRight size={16} />}
            sx={{ flexShrink: 0, '&:hover .MuiButton-endIcon': { transform: 'translateX(3px)' }, '& .MuiButton-endIcon': { transition: 'transform .2s ease' } }}
          >
            {actionLabel ?? 'Ver todos'}
          </Button>
        ))}
    </Stack>
  );
}
