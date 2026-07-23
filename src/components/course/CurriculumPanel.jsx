import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'

import { ModuleAccordion } from './ModuleAccordion'
import { ProgressBar } from '../common/ProgressBar'
import { formatDuration } from '../../utils/format'

/**
 * Lista completa de módulos e aulas. Aparece na coluna lateral do player
 * (desktop) e dentro da aba "Conteúdo" (mobile).
 */
export function CurriculumPanel({
  curriculum = [],
  activeLessonId,
  activeModuleId,
  stats,
  isCompleted,
  onSelectLesson,
  onToggleComplete,
  showHeader = true,
}) {
  return (
    <Box>
      {showHeader && stats && (
        <Box sx={{ mb: 2.5 }}>
          <Stack
            direction="row"
            sx={{
              justifyContent: "space-between",
              alignItems: "baseline",
              mb: 1.25
            }}>
            <Typography variant="h5">Conteúdo do curso</Typography>
            <Typography variant="caption" sx={{
              color: "text.secondary"
            }}>
              {stats.completed}/{stats.total}
            </Typography>
          </Stack>

          <ProgressBar value={stats.percent} showValue label="Progresso" />

          <Typography
            variant="caption"
            sx={{
              color: "text.disabled",
              display: 'block',
              mt: 1
            }}>
            {stats.remainingSeconds > 0
              ? `Faltam ${formatDuration(stats.remainingSeconds)}`
              : 'Curso concluído — parabéns!'}
          </Typography>
        </Box>
      )}
      <Stack spacing={1.25}>
        {curriculum.map((module, index) => (
          <ModuleAccordion
            key={module.id}
            module={module}
            index={index + 1}
            defaultExpanded={module.id === activeModuleId}
            activeLessonId={activeLessonId}
            isCompleted={isCompleted}
            onSelectLesson={onSelectLesson}
            onToggleComplete={onToggleComplete}
            showProgress={false}
          />
        ))}
      </Stack>
    </Box>
  );
}
