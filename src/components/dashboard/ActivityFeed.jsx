import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { alpha } from '@mui/material/styles'
import { motion } from 'framer-motion'
import { Link as RouterLink } from 'react-router-dom'
import { LuPlay, LuMessageCircle, LuAward, LuCircleCheck, LuFlame, LuActivity } from 'react-icons/lu'

import { Surface } from '../common/Surface'
import { EmptyState } from '../common/states/EmptyState'
import { fadeUp, stagger } from '../../utils/motion'
import { formatRelativeTime } from '../../utils/format'

const activityMeta = {
  lesson: { icon: LuPlay, color: '#6366F1' },
  comment: { icon: LuMessageCircle, color: '#0EA5E9' },
  certificate: { icon: LuAward, color: '#D98A0B' },
  course: { icon: LuCircleCheck, color: '#0E9F6E' },
  streak: { icon: LuFlame, color: '#EC4899' },
}

const linkFor = (activity) => {
  if (activity.lessonId) return `/cursos/${activity.courseId}/aula/${activity.lessonId}`
  if (activity.courseId) return `/cursos/${activity.courseId}`
  if (activity.topicId) return `/forum/${activity.topicId}`
  return null
}

/** Linha do tempo das últimas ações do aluno. */
export function ActivityFeed({ activities = [], limit = 6 }) {
  const items = activities.slice(0, limit)

  return (
    <Surface component={motion.div} variants={fadeUp}>
      <Typography variant="h5" sx={{ mb: 2.5 }}>
        Últimas atividades
      </Typography>
      {items.length === 0 ? (
        <EmptyState
          compact
          icon={LuActivity}
          title="Nenhuma atividade ainda"
          description="Assista a uma aula para começar a construir seu histórico."
        />
      ) : (
        <Stack component={motion.ul} variants={stagger(0.05)} initial="hidden" animate="visible" sx={{ listStyle: 'none', p: 0, m: 0 }}>
          {items.map((activity, index) => {
            const { icon: Icon, color } = activityMeta[activity.type] ?? activityMeta.lesson
            const to = linkFor(activity)
            const isLast = index === items.length - 1

            const content = (
              <Stack direction="row" spacing={1.75} sx={{ position: 'relative' }}>
                {/* Trilho vertical ligando os itens */}
                {!isLast && (
                  <Box
                    sx={{
                      position: 'absolute',
                      left: 16,
                      top: 34,
                      bottom: -14,
                      width: 1.5,
                      bgcolor: 'divider',
                    }}
                  />
                )}

                <Box
                  sx={{
                    width: 33,
                    height: 33,
                    borderRadius: '50%',
                    flexShrink: 0,
                    display: 'grid',
                    placeItems: 'center',
                    color,
                    bgcolor: alpha(color, 0.12),
                    zIndex: 1,
                  }}
                >
                  <Icon size={15} />
                </Box>

                <Box sx={{ flex: 1, minWidth: 0, pb: isLast ? 0 : 2.5 }}>
                  <Typography variant="body2" className="clamp-1" sx={{
                    fontWeight: 600
                  }}>
                    {activity.title}
                  </Typography>
                  <Typography
                    variant="caption"
                    className="clamp-1"
                    sx={{
                      color: "text.secondary",
                      display: 'block'
                    }}>
                    {activity.context}
                  </Typography>
                  <Typography
                    variant="caption"
                    sx={{
                      color: "text.disabled",
                      display: 'block',
                      mt: 0.25
                    }}>
                    {formatRelativeTime(activity.at)}
                  </Typography>
                </Box>
              </Stack>
            )

            return (
              <Box
                key={activity.id}
                component={motion.li}
                variants={fadeUp}
                sx={{
                  borderRadius: 2,
                  transition: 'background-color .18s ease',
                  ...(to && { '&:hover': { bgcolor: (theme) => alpha(theme.palette.text.primary, 0.03) } }),
                }}
              >
                {to ? (
                  <Box component={RouterLink} to={to} sx={{ display: 'block' }}>
                    {content}
                  </Box>
                ) : (
                  content
                )}
              </Box>
            )
          })}
        </Stack>
      )}
    </Surface>
  );
}
