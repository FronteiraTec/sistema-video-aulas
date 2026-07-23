import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import Divider from '@mui/material/Divider'
import { alpha } from '@mui/material/styles'
import { motion } from 'framer-motion'
import { Link as RouterLink, useNavigate } from 'react-router-dom'
import { LuClock, LuPlay, LuStar, LuUsers, LuCircleCheck } from 'react-icons/lu'

import { Surface } from '../common/Surface'
import { Thumbnail } from '../common/Thumbnail'
import { CategoryChip } from '../common/CategoryChip'
import { UserAvatar } from '../common/UserAvatar'
import { MetaRow } from '../common/MetaRow'
import { ProgressBar } from '../common/ProgressBar'
import { useProgress } from '../../contexts/ProgressContext'
import { fadeUp } from '../../utils/motion'
import { formatDuration, formatCompact, formatDecimal } from '../../utils/format'

/** Selo flutuante sobre a capa. */
function ThumbBadge({ children, position }) {
  return (
    <Box
      sx={{
        position: 'absolute',
        zIndex: 4,
        px: 1,
        py: 0.375,
        borderRadius: 1.25,
        bgcolor: alpha('#0B0B10', 0.62),
        backdropFilter: 'blur(6px)',
        color: '#fff',
        fontSize: '0.6875rem',
        fontWeight: 600,
        display: 'flex',
        alignItems: 'center',
        gap: 0.5,
        ...position,
      }}
    >
      {children}
    </Box>
  )
}

/**
 * Card de curso usado na Home, na listagem e em "Meu Aprendizado".
 * O progresso vem do contexto para refletir aulas concluídas em tempo real.
 */
export function CourseCard({ course, showProgress = true }) {
  const navigate = useNavigate()
  const { getCourseStats, getResumeLessonId } = useProgress()

  const stats = getCourseStats(course.id)
  const isEnrolled = course.enrolled
  const isComplete = stats.percent === 100

  const goToLesson = (event) => {
    event.preventDefault()
    event.stopPropagation()
    navigate(`/cursos/${course.id}/aula/${getResumeLessonId(course.id)}`)
  }

  return (
    <Surface
      component={motion.article}
      variants={fadeUp}
      interactive
      padding={0}
      sx={{ overflow: 'hidden', display: 'flex', flexDirection: 'column', height: '100%' }}
    >
      <Box component={RouterLink} to={`/cursos/${course.id}`} sx={{ display: 'block' }}>
        <Thumbnail
          course={course}
          overlay={
            <>
              <ThumbBadge position={{ top: 10, left: 10 }}>{course.level}</ThumbBadge>
              <ThumbBadge position={{ bottom: 10, right: 10 }}>
                <LuClock size={11} />
                {formatDuration(course.duration)}
              </ThumbBadge>
              {isComplete && (
                <ThumbBadge position={{ top: 10, right: 10 }}>
                  <LuCircleCheck size={11} />
                  Concluído
                </ThumbBadge>
              )}
            </>
          }
        />
      </Box>
      <Stack sx={{ p: 2.5, flex: 1 }}>
        <Stack
          direction="row"
          spacing={1}
          sx={{
            justifyContent: "space-between",
            alignItems: "center",
            mb: 1.5
          }}>
          <CategoryChip category={course.category} />
          <MetaRow
            items={[
              { icon: LuStar, label: formatDecimal(course.rating), color: 'warning.main' },
              { icon: LuUsers, label: formatCompact(course.studentsCount) },
            ]}
            spacing={1.5}
          />
        </Stack>

        <Typography
          component={RouterLink}
          to={`/cursos/${course.id}`}
          variant="h5"
          className="clamp-2"
          sx={{ display: 'block', transition: 'color .18s ease', '&:hover': { color: 'primary.main' } }}
        >
          {course.title}
        </Typography>

        <Typography
          variant="body2"
          className="clamp-2"
          sx={{
            color: "text.secondary",
            mt: 0.75
          }}>
          {course.tagline}
        </Typography>

        <Box sx={{ flex: 1, minHeight: 16 }} />

        <Stack
          direction="row"
          spacing={1.25}
          sx={{
            alignItems: "center",
            mt: 2
          }}>
          <UserAvatar user={course.instructor} size={28} />
          <Typography
            variant="body2"
            noWrap
            sx={{
              color: "text.secondary",
              flex: 1
            }}>
            {course.instructor?.name}
          </Typography>
          <Typography
            variant="caption"
            sx={{
              color: "text.disabled",
              flexShrink: 0
            }}>
            {course.lessonsCount} aulas
          </Typography>
        </Stack>

        {showProgress && isEnrolled && (
          <>
            <Divider sx={{ my: 2 }} />
            <ProgressBar
              value={stats.percent}
              label={`${stats.completed} de ${stats.total} aulas`}
              showValue
            />
            <Button
              fullWidth
              variant={isComplete ? 'outlined' : 'contained'}
              size="small"
              startIcon={<LuPlay size={14} />}
              onClick={goToLesson}
              sx={{ mt: 2 }}
            >
              {isComplete ? 'Revisar curso' : stats.completed > 0 ? 'Continuar' : 'Começar agora'}
            </Button>
          </>
        )}
      </Stack>
    </Surface>
  );
}
