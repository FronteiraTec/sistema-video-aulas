import { useState } from 'react'
import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import Skeleton from '@mui/material/Skeleton'
import { motion } from 'framer-motion'
import { Link as RouterLink, useParams } from 'react-router-dom'
import { LuArrowLeft, LuMessageSquare } from 'react-icons/lu'

import { PageTransition } from '../components/common/PageTransition'
import { Breadcrumb } from '../components/common/Breadcrumb'
import { Surface } from '../components/common/Surface'
import { AsyncBoundary } from '../components/common/states/AsyncBoundary'
import { EmptyState } from '../components/common/states/EmptyState'
import { CommentSkeleton } from '../components/common/states/Skeletons'
import { TopicPost } from '../components/forum/TopicPost'
import { Comment } from '../components/comments/Comment'
import { CommentForm } from '../components/comments/CommentForm'

import { useAsync } from '../hooks/useAsync'
import { useThread } from '../hooks/useThread'
import { getTopic } from '../services/forumService'
import { stagger } from '../utils/motion'

function TopicSkeleton() {
  return (
    <Box>
      <Skeleton variant="rounded" height={340} />
      <Skeleton width="30%" height={30} sx={{ mt: 5 }} />
      <Box sx={{ mt: 3 }}>
        <CommentSkeleton count={3} />
      </Box>
    </Box>
  )
}

/** Discussão completa: post principal, respostas aninhadas e campo de resposta. */
export default function ForumTopicPage() {
  const { topicId } = useParams()
  const query = useAsync(() => getTopic(topicId), [topicId])
  const [likedTopic, setLikedTopic] = useState(false)

  const { thread, total, addReply, toggleLike, currentUserId } = useThread(query.data?.replies)

  return (
    <PageTransition maxWidth={980}>
      <AsyncBoundary query={query} skeleton={<TopicSkeleton />} errorTitle="Tópico não encontrado">
        {({ topic }) => (
          <>
            <Breadcrumb
              items={[
                { label: 'Início', to: '/' },
                { label: 'Fórum', to: '/forum' },
                { label: topic.title },
              ]}
            />

            <Button
              component={RouterLink}
              to="/forum"
              size="small"
              startIcon={<LuArrowLeft size={15} />}
              sx={{ mb: 2.5, ml: -1, color: 'text.secondary' }}
            >
              Voltar para o fórum
            </Button>

            <TopicPost
              topic={topic}
              repliesCount={total}
              liked={likedTopic}
              onToggleLike={() => setLikedTopic((value) => !value)}
            />

            <Box sx={{ mt: 5 }}>
              <Typography variant="h4" sx={{ mb: 2.5 }}>
                {total} {total === 1 ? 'resposta' : 'respostas'}
              </Typography>

              {thread.length === 0 ? (
                <Surface>
                  <EmptyState
                    compact
                    icon={LuMessageSquare}
                    title="Ninguém respondeu ainda"
                    description="Sabe algo sobre o assunto? Sua resposta pode destravar essa pessoa."
                  />
                </Surface>
              ) : (
                <Stack component={motion.div} variants={stagger(0.07)} initial="hidden" animate="visible" spacing={3.5}>
                  {thread.map((reply) => (
                    <Comment
                      key={reply.id}
                      comment={reply}
                      currentUserId={currentUserId}
                      onReply={addReply}
                      onToggleLike={toggleLike}
                    />
                  ))}
                </Stack>
              )}
            </Box>

            <Surface sx={{ mt: 5 }}>
              <Typography variant="h5" sx={{ mb: 2.5 }}>
                Sua resposta
              </Typography>
              <CommentForm
                submitLabel="Publicar resposta"
                placeholder="Contribua com sua experiência. Se for uma correção, explique o porquê."
                onSubmit={(body) => addReply(null, body)}
              />
            </Surface>
          </>
        )}
      </AsyncBoundary>
    </PageTransition>
  )
}
