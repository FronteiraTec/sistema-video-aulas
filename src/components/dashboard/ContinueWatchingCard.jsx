import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import { alpha } from '@mui/material/styles'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { LuPlay, LuClock } from 'react-icons/lu'

import { Surface } from '../common/Surface'
import { Thumbnail } from '../common/Thumbnail'
import { ProgressBar } from '../common/ProgressBar'
import { useProgress } from '../../contexts/ProgressContext'
import { fadeUp } from '../../utils/motion'
import { formatTimecode } from '../../utils/format'

/** Card horizontal de "continuar assistindo". */
export function ContinueWatchingCard({ course, lesson }) {
  const navigate = useNavigate()
  const { getCourseStats, getResumeLessonId } = useProgress()
  const stats = getCourseStats(course.id)

  const resume = () => navigate(`/cursos/${course.id}/aula/${getResumeLessonId(course.id)}`)

  return (
    <Surface component={motion.article} variants={fadeUp} interactive padding={0} onClick={resume} sx={{ overflow: 'hidden' }}>
      <Stack direction="row">
        <Box sx={{ width: { xs: 116, sm: 168 }, flexShrink: 0, position: 'relative' }}>
          <Thumbnail course={course} ratio="1 / 1" glyphSize={30} sx={{ height: '100%' }} />

          <Box
            sx={{
              position: 'absolute',
              inset: 0,
              display: 'grid',
              placeItems: 'center',
              zIndex: 4,
              bgcolor: alpha('#0B0B10', 0.25),
              opacity: 0,
              transition: 'opacity .25s ease',
              '.MuiPaper-root:hover &': { opacity: 1 },
            }}
          >
            <Box
              sx={{
                width: 40,
                height: 40,
                borderRadius: '50%',
                display: 'grid',
                placeItems: 'center',
                color: '#fff',
                bgcolor: alpha('#fff', 0.2),
                backdropFilter: 'blur(6px)',
              }}
            >
              <LuPlay size={17} />
            </Box>
          </Box>
        </Box>

        <Stack sx={{ flex: 1, minWidth: 0, p: 2.5 }}>
          <Typography variant="caption" noWrap sx={{
            color: "text.secondary"
          }}>
            {course.title}
          </Typography>

          <Typography variant="subtitle1" className="clamp-2" sx={{ mt: 0.25 }}>
            {lesson.title}
          </Typography>

          <Stack
            direction="row"
            spacing={0.625}
            sx={{
              alignItems: "center",
              mt: 0.75,
              color: 'text.disabled'
            }}>
            <LuClock size={12} />
            <Typography variant="caption">{formatTimecode(lesson.duration)}</Typography>
          </Stack>

          <Box sx={{ flex: 1, minHeight: 12 }} />

          <ProgressBar value={stats.percent} height={5} />

          <Stack
            direction="row"
            sx={{
              justifyContent: "space-between",
              alignItems: "center",
              mt: 1.25
            }}>
            <Typography variant="caption" sx={{
              color: "text.secondary"
            }}>
              {stats.completed}/{stats.total} aulas
            </Typography>
            <Button size="small" endIcon={<LuPlay size={12} />} sx={{ mr: -1 }}>
              Continuar
            </Button>
          </Stack>
        </Stack>
      </Stack>
    </Surface>
  );
}
