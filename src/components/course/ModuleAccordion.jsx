import { useState } from 'react'
import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import ButtonBase from '@mui/material/ButtonBase'
import { alpha } from '@mui/material/styles'
import { AnimatePresence, motion } from 'framer-motion'
import { LuChevronDown, LuCircleCheck } from 'react-icons/lu'

import { LessonCard } from './LessonCard'
import { ProgressBar } from '../common/ProgressBar'
import { collapse } from '../../utils/motion'
import { formatDuration } from '../../utils/format'

/**
 * Módulo expansível com a lista de aulas.
 * A altura é animada pelo Framer Motion para a expansão ficar contínua.
 */
export function ModuleAccordion({
  module,
  index,
  defaultExpanded = false,
  activeLessonId,
  isCompleted,
  onSelectLesson,
  onToggleComplete,
  showProgress = true,
}) {
  const [expanded, setExpanded] = useState(defaultExpanded)

  const total = module.lessons.length
  const completedCount = module.lessons.filter((lesson) => isCompleted?.(lesson.id)).length
  const duration = module.lessons.reduce((sum, lesson) => sum + lesson.duration, 0)
  const isDone = total > 0 && completedCount === total
  const contentId = `modulo-${module.id}-conteudo`

  return (
    <Box
      sx={(theme) => ({
        borderRadius: `${theme.custom.radii.md}px`,
        border: '1px solid',
        borderColor: expanded ? theme.custom.borderStrong : 'divider',
        bgcolor: expanded ? theme.custom.surface : 'transparent',
        overflow: 'hidden',
        transition: 'border-color .2s ease, background-color .2s ease',
      })}
    >
      <ButtonBase
        onClick={() => setExpanded((value) => !value)}
        aria-expanded={expanded}
        aria-controls={contentId}
        sx={{ width: '100%', p: 2, justifyContent: 'flex-start', textAlign: 'left', gap: 1.5 }}
      >
        <Box
          sx={(theme) => ({
            width: 30,
            height: 30,
            borderRadius: '50%',
            flexShrink: 0,
            display: 'grid',
            placeItems: 'center',
            fontSize: '0.8125rem',
            fontWeight: 700,
            color: isDone ? theme.palette.success.main : theme.palette.text.secondary,
            bgcolor: isDone
              ? alpha(theme.palette.success.main, 0.12)
              : alpha(theme.palette.text.secondary, 0.1),
          })}
        >
          {isDone ? <LuCircleCheck size={16} /> : index}
        </Box>

        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Typography variant="subtitle1" className="clamp-1">
            {module.title}
          </Typography>
          <Typography variant="caption" sx={{
            color: "text.secondary"
          }}>
            {completedCount}/{total} aulas · {formatDuration(duration)}
          </Typography>
        </Box>

        <Box
          component={motion.span}
          animate={{ rotate: expanded ? 180 : 0 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          sx={{ display: 'grid', placeItems: 'center', color: 'text.secondary', flexShrink: 0 }}
        >
          <LuChevronDown size={17} />
        </Box>
      </ButtonBase>
      {showProgress && total > 0 && (
        <Box sx={{ px: 2, pb: expanded ? 1 : 2 }}>
          <ProgressBar value={(completedCount / total) * 100} height={4} />
        </Box>
      )}
      <AnimatePresence initial={false}>
        {expanded && (
          <Box
            component={motion.div}
            id={contentId}
            variants={collapse}
            initial="hidden"
            animate="visible"
            exit="hidden"
            sx={{ overflow: 'hidden' }}
          >
            <Stack spacing={0.25} sx={{ px: 1, pb: 1.5, pt: 0.5 }}>
              {module.lessons.map((lesson) => (
                <LessonCard
                  key={lesson.id}
                  lesson={lesson}
                  index={lesson.order}
                  active={lesson.id === activeLessonId}
                  completed={isCompleted?.(lesson.id) ?? false}
                  onSelect={onSelectLesson}
                  onToggleComplete={onToggleComplete}
                />
              ))}
            </Stack>
          </Box>
        )}
      </AnimatePresence>
    </Box>
  );
}
