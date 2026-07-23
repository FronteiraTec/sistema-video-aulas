import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import Chip from '@mui/material/Chip'
import Button from '@mui/material/Button'
import Divider from '@mui/material/Divider'
import IconButton from '@mui/material/IconButton'
import Tooltip from '@mui/material/Tooltip'
import { alpha } from '@mui/material/styles'
import { motion } from 'framer-motion'
import { LuHeart, LuEye, LuMessageSquare, LuShare2, LuBookmark, LuPin, LuCircleCheck } from 'react-icons/lu'

import { Surface } from '../common/Surface'
import { UserAvatar } from '../common/UserAvatar'
import { RichText } from '../common/RichText'
import { fadeUp } from '../../utils/motion'
import { formatRelativeTime, formatCompact, formatDateTime } from '../../utils/format'

/** Post principal de um tópico do fórum. */
export function TopicPost({ topic, repliesCount, liked, onToggleLike }) {
  const color = topic.category?.color ?? '#6366F1'

  return (
    <Surface component={motion.article} variants={fadeUp} padding={{ xs: 2.5, md: 4 }}>
      <Stack
        direction="row"
        spacing={1}
        useFlexGap
        sx={{
          alignItems: "center",
          flexWrap: "wrap",
          mb: 2
        }}>
        <Chip
          label={topic.category?.name}
          size="small"
          sx={{ fontWeight: 700, color, bgcolor: alpha(color, 0.12) }}
        />

        {topic.pinned && (
          <Stack
            direction="row"
            spacing={0.5}
            sx={{
              alignItems: "center",
              color: 'secondary.main'
            }}>
            <LuPin size={13} />
            <Typography variant="caption" sx={{
              fontWeight: 700
            }}>
              Fixado
            </Typography>
          </Stack>
        )}

        {topic.solved && (
          <Stack
            direction="row"
            spacing={0.5}
            sx={{
              alignItems: "center",
              color: 'success.main'
            }}>
            <LuCircleCheck size={14} />
            <Typography variant="caption" sx={{
              fontWeight: 700
            }}>
              Resolvido
            </Typography>
          </Stack>
        )}
      </Stack>
      <Typography variant="h2" sx={{ fontSize: { xs: '1.5rem', md: '2rem' } }}>
        {topic.title}
      </Typography>
      <Stack
        direction="row"
        spacing={1.75}
        sx={{
          alignItems: "center",
          mt: 2.5
        }}>
        <UserAvatar user={topic.author} size={42} />
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Typography variant="subtitle1">{topic.author?.name}</Typography>
          <Typography variant="caption" sx={{
            color: "text.secondary"
          }}>
            {topic.author?.title} · {formatDateTime(topic.createdAt)}
          </Typography>
        </Box>

        <Stack direction="row" spacing={0.5}>
          <Tooltip title="Salvar tópico">
            <IconButton size="small" sx={{ color: 'text.secondary' }}>
              <LuBookmark size={16} />
            </IconButton>
          </Tooltip>
          <Tooltip title="Compartilhar">
            <IconButton size="small" sx={{ color: 'text.secondary' }}>
              <LuShare2 size={16} />
            </IconButton>
          </Tooltip>
        </Stack>
      </Stack>
      <Divider sx={{ my: 3 }} />
      <RichText>{topic.body}</RichText>
      {topic.tags?.length > 0 && (
        <Stack
          direction="row"
          spacing={1}
          useFlexGap
          sx={{
            flexWrap: "wrap",
            mt: 3
          }}>
          {topic.tags.map((tag) => (
            <Chip key={tag} label={`#${tag}`} size="small" variant="outlined" sx={{ color: 'text.secondary' }} />
          ))}
        </Stack>
      )}
      <Divider sx={{ my: 3 }} />
      <Stack
        direction="row"
        spacing={1}
        useFlexGap
        sx={{
          alignItems: "center",
          flexWrap: "wrap"
        }}>
        <Button
          size="small"
          variant={liked ? 'contained' : 'outlined'}
          color={liked ? 'primary' : 'inherit'}
          startIcon={<LuHeart size={14} fill={liked ? 'currentColor' : 'none'} />}
          onClick={onToggleLike}
        >
          {topic.likes + (liked ? 1 : 0)}
        </Button>

        <Stack direction="row" spacing={2.5} sx={{ ml: 1, color: 'text.secondary' }}>
          <Stack direction="row" spacing={0.625} sx={{
            alignItems: "center"
          }}>
            <LuMessageSquare size={14} />
            <Typography variant="caption" sx={{
              fontWeight: 500
            }}>
              {repliesCount} respostas
            </Typography>
          </Stack>
          <Stack direction="row" spacing={0.625} sx={{
            alignItems: "center"
          }}>
            <LuEye size={14} />
            <Typography variant="caption" sx={{
              fontWeight: 500
            }}>
              {formatCompact(topic.views)} visualizações
            </Typography>
          </Stack>
        </Stack>

        <Box sx={{ flex: 1 }} />

        <Typography variant="caption" sx={{
          color: "text.disabled"
        }}>
          Última atividade {formatRelativeTime(topic.lastActivityAt)}
        </Typography>
      </Stack>
    </Surface>
  );
}
