import { useState } from 'react'
import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import Chip from '@mui/material/Chip'
import { alpha } from '@mui/material/styles'
import { AnimatePresence, motion } from 'framer-motion'
import { LuHeart, LuReply, LuChevronDown } from 'react-icons/lu'

import { UserAvatar } from '../common/UserAvatar'
import { CommentForm } from './CommentForm'
import { formatRelativeTime } from '../../utils/format'
import { fadeUp } from '../../utils/motion'

const MAX_DEPTH = 3

const roleLabels = { instructor: 'Instrutor', moderator: 'Moderação' }

/**
 * Comentário com respostas aninhadas. A partir de `MAX_DEPTH` as respostas
 * deixam de recuar para o texto não virar uma coluna estreita no mobile.
 */
export function Comment({ comment, depth = 0, currentUserId, onReply, onToggleLike }) {
  const [replying, setReplying] = useState(false)
  const [showReplies, setShowReplies] = useState(depth < 2)

  const replies = comment.children ?? []
  const isAuthor = comment.userId === currentUserId
  const roleLabel = roleLabels[comment.user?.role]

  const handleReply = (body) => {
    onReply?.(comment.id, body)
    setReplying(false)
    setShowReplies(true)
  }

  return (
    <Box component={motion.div} variants={fadeUp} initial="hidden" animate="visible" layout>
      <Stack direction="row" spacing={1.75} sx={{
        alignItems: "flex-start"
      }}>
        <UserAvatar user={comment.user} size={38} sx={{ flexShrink: 0 }} />

        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Stack
            direction="row"
            spacing={1}
            useFlexGap
            sx={{
              alignItems: "center",
              flexWrap: "wrap"
            }}>
            <Typography variant="subtitle2" sx={{
              color: "text.primary"
            }}>
              {isAuthor ? 'Você' : comment.user?.name}
            </Typography>

            {roleLabel && (
              <Chip
                label={roleLabel}
                size="small"
                sx={(theme) => ({
                  height: 20,
                  fontSize: '0.6875rem',
                  fontWeight: 700,
                  color: 'primary.main',
                  bgcolor: alpha(theme.palette.primary.main, 0.12),
                })}
              />
            )}

            <Typography variant="caption" sx={{
              color: "text.disabled"
            }}>
              {formatRelativeTime(comment.createdAt)}
            </Typography>
          </Stack>

          <Typography variant="body2" sx={{ mt: 0.75, whiteSpace: 'pre-line' }}>
            {comment.body}
          </Typography>

          <Stack
            direction="row"
            spacing={0.5}
            sx={{
              alignItems: "center",
              mt: 1,
              ml: -1
            }}>
            <Button
              size="small"
              onClick={() => onToggleLike?.(comment.id)}
              startIcon={
                <LuHeart
                  size={14}
                  fill={comment.likedByMe ? 'currentColor' : 'none'}
                  style={{ transition: 'transform .2s ease' }}
                />
              }
              sx={{
                minWidth: 0,
                color: comment.likedByMe ? 'error.main' : 'text.secondary',
                fontWeight: 500,
                '&:hover .react-icons': { transform: 'scale(1.15)' },
              }}
            >
              {comment.likes}
            </Button>

            {depth < MAX_DEPTH && (
              <Button
                size="small"
                startIcon={<LuReply size={14} />}
                onClick={() => setReplying((value) => !value)}
                sx={{ minWidth: 0, color: 'text.secondary', fontWeight: 500 }}
              >
                Responder
              </Button>
            )}

            {replies.length > 0 && (
              <Button
                size="small"
                onClick={() => setShowReplies((value) => !value)}
                endIcon={
                  <Box
                    component={motion.span}
                    animate={{ rotate: showReplies ? 180 : 0 }}
                    sx={{ display: 'grid', placeItems: 'center' }}
                  >
                    <LuChevronDown size={14} />
                  </Box>
                }
                sx={{ minWidth: 0, color: 'text.secondary', fontWeight: 500 }}
              >
                {replies.length} {replies.length === 1 ? 'resposta' : 'respostas'}
              </Button>
            )}
          </Stack>

          <AnimatePresence initial={false}>
            {replying && (
              <Box
                component={motion.div}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                sx={{ overflow: 'hidden', pt: 1.5 }}
              >
                <CommentForm
                  compact
                  autoFocus
                  submitLabel="Responder"
                  placeholder={`Responder a ${comment.user?.name ?? 'este comentário'}…`}
                  onSubmit={handleReply}
                  onCancel={() => setReplying(false)}
                />
              </Box>
            )}
          </AnimatePresence>
        </Box>
      </Stack>
      <AnimatePresence initial={false}>
        {showReplies && replies.length > 0 && (
          <Stack
            component={motion.div}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            spacing={3}
            sx={{
              overflow: 'hidden',
              mt: 3,
              ml: { xs: 2, sm: depth < MAX_DEPTH - 1 ? 6.5 : 2 },
              pl: { xs: 2, sm: 2.5 },
              borderLeft: '2px solid',
              borderColor: 'divider',
            }}
          >
            {replies.map((reply) => (
              <Comment
                key={reply.id}
                comment={reply}
                depth={depth + 1}
                currentUserId={currentUserId}
                onReply={onReply}
                onToggleLike={onToggleLike}
              />
            ))}
          </Stack>
        )}
      </AnimatePresence>
    </Box>
  );
}
