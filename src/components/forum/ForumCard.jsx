import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import Chip from '@mui/material/Chip'
import Tooltip from '@mui/material/Tooltip'
import { alpha } from '@mui/material/styles'
import { motion } from 'framer-motion'
import { Link as RouterLink } from 'react-router-dom'
import { LuMessageSquare, LuEye, LuPin, LuCircleCheck, LuHeart } from 'react-icons/lu'

import { Surface } from '../common/Surface'
import { UserAvatar } from '../common/UserAvatar'
import { fadeUp } from '../../utils/motion'
import { formatRelativeTime, formatCompact, stripMarkdown } from '../../utils/format'

/** Linha da lista de tópicos do fórum. */
export function ForumCard({ topic }) {
  const color = topic.category?.color ?? '#6366F1'

  return (
    <Surface
      component={motion.article}
      variants={fadeUp}
      interactive
      padding={0}
      sx={{ overflow: 'hidden', position: 'relative' }}
    >
      {/* Faixa lateral com a cor da categoria */}
      <Box sx={{ position: 'absolute', inset: '0 auto 0 0', width: 3, bgcolor: color }} />
      <Box component={RouterLink} to={`/forum/${topic.id}`} sx={{ display: 'block', p: 2.5, pl: 3 }}>
        <Stack direction={{ xs: 'column', md: 'row' }} spacing={2.5} sx={{
          alignItems: { md: 'center' }
        }}>
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Stack
              direction="row"
              spacing={1}
              useFlexGap
              sx={{
                alignItems: "center",
                flexWrap: "wrap",
                mb: 1
              }}>
              <Chip
                label={topic.category?.name}
                size="small"
                sx={{
                  height: 22,
                  fontSize: '0.6875rem',
                  fontWeight: 700,
                  color,
                  bgcolor: alpha(color, 0.12),
                }}
              />

              {topic.pinned && (
                <Tooltip title="Tópico fixado">
                  <Box sx={{ display: 'grid', placeItems: 'center', color: 'secondary.main' }}>
                    <LuPin size={13} />
                  </Box>
                </Tooltip>
              )}

              {topic.solved && (
                <Stack
                  direction="row"
                  spacing={0.5}
                  sx={{
                    alignItems: "center",
                    color: 'success.main'
                  }}>
                  <LuCircleCheck size={13} />
                  <Typography variant="caption" sx={{
                    fontWeight: 700
                  }}>
                    Resolvido
                  </Typography>
                </Stack>
              )}
            </Stack>

            <Typography
              variant="h5"
              className="clamp-2"
              sx={{ transition: 'color .18s ease', '&:hover': { color: 'primary.main' } }}
            >
              {topic.title}
            </Typography>

            <Typography
              variant="body2"
              className="clamp-2"
              sx={{
                color: "text.secondary",
                mt: 0.75
              }}>
              {stripMarkdown(topic.body)}
            </Typography>

            <Stack
              direction="row"
              spacing={1.25}
              useFlexGap
              sx={{
                alignItems: "center",
                flexWrap: "wrap",
                mt: 1.75
              }}>
              <UserAvatar user={topic.author} size={22} />
              <Typography variant="caption" sx={{
                color: "text.secondary"
              }}>
                <Typography
                  component="span"
                  variant="caption"
                  sx={{
                    fontWeight: 600,
                    color: "text.primary"
                  }}>
                  {topic.author?.name}
                </Typography>{' '}
                · {formatRelativeTime(topic.createdAt)}
              </Typography>

              {topic.tags?.slice(0, 2).map((tag) => (
                <Typography key={tag} variant="caption" sx={{
                  color: "text.disabled"
                }}>
                  #{tag}
                </Typography>
              ))}
            </Stack>
          </Box>

          {/* Métricas do tópico */}
          <Stack
            direction="row"
            spacing={2.5}
            sx={{
              flexShrink: 0,
              pl: { md: 2.5 },
              borderLeft: { md: '1px solid' },
              borderColor: { md: 'divider' },
            }}
          >
            {[
              { icon: LuMessageSquare, value: topic.repliesCount, label: 'respostas' },
              { icon: LuEye, value: formatCompact(topic.views), label: 'visualizações' },
              { icon: LuHeart, value: topic.likes, label: 'curtidas' },
            ].map(({ icon: Icon, value, label }) => (
              <Tooltip key={label} title={label}>
                <Stack
                  sx={{
                    alignItems: "center",
                    minWidth: 46,
                    color: 'text.secondary'
                  }}>
                  <Icon size={15} />
                  <Typography
                    variant="subtitle2"
                    sx={{
                      color: "text.primary",
                      mt: 0.5
                    }}>
                    {value}
                  </Typography>
                </Stack>
              </Tooltip>
            ))}
          </Stack>
        </Stack>

        <Typography
          variant="caption"
          sx={{
            color: "text.disabled",
            display: 'block',
            mt: 1.75
          }}>
          Última atividade {formatRelativeTime(topic.lastActivityAt)}
          {topic.lastActivityUser && ` por ${topic.lastActivityUser.name}`}
        </Typography>
      </Box>
    </Surface>
  );
}
