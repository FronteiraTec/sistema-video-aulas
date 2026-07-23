import { useState } from 'react'
import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import Tabs from '@mui/material/Tabs'
import Tab from '@mui/material/Tab'
import Button from '@mui/material/Button'
import { AnimatePresence, motion } from 'framer-motion'
import { Link as RouterLink } from 'react-router-dom'
import { LuGraduationCap, LuArrowRight } from 'react-icons/lu'

import { PageTransition } from '../components/common/PageTransition'
import { StaggerGroup } from '../components/common/StaggerGroup'
import { Breadcrumb } from '../components/common/Breadcrumb'
import { Surface } from '../components/common/Surface'
import { StatCard } from '../components/common/StatCard'
import { AsyncBoundary } from '../components/common/states/AsyncBoundary'
import { EmptyState } from '../components/common/states/EmptyState'
import { CourseGridSkeleton } from '../components/common/states/Skeletons'
import { CourseGrid } from '../components/course/CourseGrid'

import { useAsync } from '../hooks/useAsync'
import { useProgress } from '../contexts/ProgressContext'
import { getEnrolledCourses } from '../services/courseService'
import { formatDuration } from '../utils/format'
import { fadeIn } from '../utils/motion'

const TABS = [
  { value: 'todos', label: 'Todos' },
  { value: 'andamento', label: 'Em andamento' },
  { value: 'nao-iniciados', label: 'Não iniciados' },
  { value: 'concluidos', label: 'Concluídos' },
]

export default function MyLearningPage() {
  const [tab, setTab] = useState('todos')
  const query = useAsync(() => getEnrolledCourses(), [])
  const { getCourseStats, totalCompleted } = useProgress()

  const filterCourses = (courses) =>
    courses.filter((course) => {
      const { percent } = getCourseStats(course.id)
      if (tab === 'andamento') return percent > 0 && percent < 100
      if (tab === 'nao-iniciados') return percent === 0
      if (tab === 'concluidos') return percent === 100
      return true
    })

  return (
    <PageTransition>
      <Breadcrumb items={[{ label: 'Início', to: '/' }, { label: 'Meu Aprendizado' }]} />
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={2}
        sx={{
          justifyContent: "space-between",
          alignItems: { sm: 'flex-end' },
          mb: 4
        }}>
        <Box>
          <Typography variant="h2">Meu aprendizado</Typography>
          <Typography
            variant="body1"
            sx={{
              color: "text.secondary",
              mt: 1,
              maxWidth: 620
            }}>
            Todos os cursos em que você está matriculado, com o progresso atualizado a cada aula
            concluída.
          </Typography>
        </Box>

        <Button
          component={RouterLink}
          to="/cursos"
          variant="outlined"
          color="inherit"
          endIcon={<LuArrowRight size={15} />}
          sx={{ flexShrink: 0 }}
        >
          Explorar catálogo
        </Button>
      </Stack>
      <AsyncBoundary query={query} skeleton={<CourseGridSkeleton count={4} />}>
        {(courses) => {
          const stats = courses.map((course) => getCourseStats(course.id))
          const completed = stats.filter((item) => item.percent === 100).length
          const remaining = stats.reduce((sum, item) => sum + item.remainingSeconds, 0)
          const visible = filterCourses(courses)

          return (
            <StaggerGroup>
              <Box
                sx={{
                  display: 'grid',
                  gap: 2.5,
                  gridTemplateColumns: { xs: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' },
                  mb: 4,
                }}
              >
                <StatCard label="Cursos matriculados" value={courses.length} icon="book" />
                <StatCard label="Cursos concluídos" value={completed} icon="graduation" color="#0E9F6E" />
                <StatCard label="Aulas concluídas" value={totalCompleted} icon="check" color="#0EA5E9" />
                <StatCard label="Conteúdo restante" value={formatDuration(remaining)} icon="clock" color="#EC4899" />
              </Box>

              <Tabs
                value={tab}
                onChange={(_, value) => setTab(value)}
                variant="scrollable"
                scrollButtons="auto"
                sx={{ mb: 3.5, borderBottom: '1px solid', borderColor: 'divider' }}
              >
                {TABS.map((item) => (
                  <Tab key={item.value} value={item.value} label={item.label} />
                ))}
              </Tabs>

              <AnimatePresence mode="wait">
                <Box component={motion.div} key={tab} variants={fadeIn} initial="hidden" animate="visible">
                  {visible.length === 0 ? (
                    <Surface>
                      <EmptyState
                        icon={LuGraduationCap}
                        title="Nenhum curso nesta aba"
                        description={
                          tab === 'concluidos'
                            ? 'Termine todas as aulas de um curso para vê-lo aqui.'
                            : 'Escolha outra aba ou matricule-se em um novo curso.'
                        }
                        actionLabel="Ver catálogo"
                        onAction={() => setTab('todos')}
                      />
                    </Surface>
                  ) : (
                    <CourseGrid courses={visible} />
                  )}
                </Box>
              </AnimatePresence>
            </StaggerGroup>
          )
        }}
      </AsyncBoundary>
    </PageTransition>
  );
}
