import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import Divider from '@mui/material/Divider'
import { motion } from 'framer-motion'
import { LuMessageCircle } from 'react-icons/lu'

import { Comment } from './Comment'
import { CommentForm } from './CommentForm'
import { AsyncBoundary } from '../common/states/AsyncBoundary'
import { EmptyState } from '../common/states/EmptyState'
import { CommentSkeleton } from '../common/states/Skeletons'
import { useAsync } from '../../hooks/useAsync'
import { useThread } from '../../hooks/useThread'
import { getLessonComments } from '../../services/courseService'
import { stagger } from '../../utils/motion'

/** Aba de comentários da aula: carrega, lista e permite responder. */
export function CommentsSection({ lessonId }) {
  const query = useAsync(() => getLessonComments(lessonId), [lessonId])
  const { thread, total, addReply, toggleLike, currentUserId } = useThread(query.data)

  return (
    <Box>
      <Stack
        direction="row"
        spacing={1}
        sx={{
          alignItems: "center",
          mb: 2.5
        }}>
        <Typography variant="h5">Comentários</Typography>
        {!query.loading && !query.error && (
          <Typography variant="body2" sx={{
            color: "text.secondary"
          }}>
            ({total})
          </Typography>
        )}
      </Stack>
      <CommentForm onSubmit={(body) => addReply(null, body)} />
      <Divider sx={{ my: 3.5 }} />
      <AsyncBoundary
        query={query}
        skeleton={<CommentSkeleton count={3} />}
        isEmpty={() => thread.length === 0}
        empty={
          <EmptyState
            compact
            icon={LuMessageCircle}
            title="Nenhum comentário ainda"
            description="Seja a primeira pessoa a comentar esta aula. Dúvidas também são muito bem-vindas."
          />
        }
      >
        {() => (
          <Stack component={motion.div} variants={stagger(0.07)} initial="hidden" animate="visible" spacing={3.5}>
            {thread.map((comment) => (
              <Comment
                key={comment.id}
                comment={comment}
                currentUserId={currentUserId}
                onReply={addReply}
                onToggleLike={toggleLike}
              />
            ))}
          </Stack>
        )}
      </AsyncBoundary>
    </Box>
  );
}
