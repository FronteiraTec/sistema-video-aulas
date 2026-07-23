import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import Chip from '@mui/material/Chip'
import { alpha } from '@mui/material/styles'
import { motion } from 'framer-motion'

import { Surface } from '../common/Surface'
import { UserAvatar } from '../common/UserAvatar'
import { fadeUp } from '../../utils/motion'
import { formatCompact } from '../../utils/format'

const medalColors = ['#F5A524', '#A1A1AA', '#B45309']

/** Coluna lateral do fórum: regras, ranking e tags em alta. */
export function ForumSidebar({ contributors = [], tags = [], stats }) {
  return (
    <Stack spacing={2.5} sx={{ position: 'sticky', top: 92 }}>
      <Surface component={motion.div} variants={fadeUp}>
        <Typography variant="h6" sx={{ mb: 1.5 }}>
          Como funciona por aqui
        </Typography>
        <Stack component="ul" spacing={1} sx={{ pl: 2, m: 0 }}>
          {[
            'Pergunte com contexto: o que tentou e onde travou.',
            'Crítica é bem-vinda; grosseria não.',
            'Marque como resolvido quando alguém te ajudar.',
          ].map((rule) => (
            <Typography key={rule} component="li" variant="body2" sx={{
              color: "text.secondary"
            }}>
              {rule}
            </Typography>
          ))}
        </Stack>
      </Surface>
      {stats && (
        <Surface component={motion.div} variants={fadeUp}>
          <Typography variant="h6" sx={{ mb: 2 }}>
            A comunidade em números
          </Typography>
          <Stack direction="row" spacing={2}>
            {stats.map((item) => (
              <Box key={item.label} sx={{ flex: 1 }}>
                <Typography variant="h4">{item.value}</Typography>
                <Typography variant="caption" sx={{
                  color: "text.secondary"
                }}>
                  {item.label}
                </Typography>
              </Box>
            ))}
          </Stack>
        </Surface>
      )}
      <Surface component={motion.div} variants={fadeUp}>
        <Typography variant="h6" sx={{ mb: 2 }}>
          Quem mais ajuda
        </Typography>
        <Stack spacing={1.75}>
          {contributors.map(({ user, score }, index) => (
            <Stack key={user.id} direction="row" spacing={1.5} sx={{
              alignItems: "center"
            }}>
              <Box sx={{ position: 'relative', flexShrink: 0 }}>
                <UserAvatar user={user} size={34} />
                {index < 3 && (
                  <Box
                    sx={{
                      position: 'absolute',
                      bottom: -3,
                      right: -3,
                      width: 17,
                      height: 17,
                      borderRadius: '50%',
                      display: 'grid',
                      placeItems: 'center',
                      fontSize: '0.625rem',
                      fontWeight: 800,
                      color: '#fff',
                      bgcolor: medalColors[index],
                      border: '2px solid',
                      borderColor: 'background.paper',
                    }}
                  >
                    {index + 1}
                  </Box>
                )}
              </Box>

              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Typography variant="body2" noWrap sx={{
                  fontWeight: 600
                }}>
                  {user.name}
                </Typography>
                <Typography
                  variant="caption"
                  noWrap
                  sx={{
                    color: "text.disabled",
                    display: 'block'
                  }}>
                  {user.title}
                </Typography>
              </Box>

              <Typography
                variant="caption"
                sx={{
                  color: "text.secondary",
                  fontWeight: 700,
                  flexShrink: 0
                }}>
                {formatCompact(score * 47)}
              </Typography>
            </Stack>
          ))}
        </Stack>
      </Surface>
      <Surface component={motion.div} variants={fadeUp}>
        <Typography variant="h6" sx={{ mb: 2 }}>
          Assuntos em alta
        </Typography>
        <Stack direction="row" spacing={1} useFlexGap sx={{
          flexWrap: "wrap"
        }}>
          {tags.map(({ tag, count }) => (
            <Chip
              key={tag}
              label={`#${tag} · ${count}`}
              size="small"
              sx={(theme) => ({
                color: 'text.secondary',
                bgcolor: alpha(theme.palette.text.secondary, 0.08),
              })}
            />
          ))}
        </Stack>
      </Surface>
    </Stack>
  );
}
