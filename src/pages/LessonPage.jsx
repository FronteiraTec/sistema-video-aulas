import { useCallback, useState } from 'react'
import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import Tabs from '@mui/material/Tabs'
import Tab from '@mui/material/Tab'
import Divider from '@mui/material/Divider'
import Skeleton from '@mui/material/Skeleton'
import Chip from '@mui/material/Chip'
import { AnimatePresence, motion } from 'framer-motion'
import { useNavigate, useParams } from 'react-router-dom'
import {
  LuArrowLeft,
  LuArrowRight,
  LuCircleCheck,
  LuCircleDot,
  LuClock,
  LuPaperclip,
  LuLayers,
} from 'react-icons/lu'

import { PageTransition } from '../components/common/PageTransition'
import { Breadcrumb } from '../components/common/Breadcrumb'
import { Surface } from '../components/common/Surface'
import { MetaRow } from '../components/common/MetaRow'
import { AsyncBoundary } from '../components/common/states/AsyncBoundary'
import { VideoPlayer } from '../components/course/VideoPlayer'
import { LessonAttachments } from '../components/course/LessonAttachments'
import { CurriculumPanel } from '../components/course/CurriculumPanel'
import { CommentsSection } from '../components/comments/CommentsSection'

import { useAsync } from '../hooks/useAsync'
import { useProgress } from '../contexts/ProgressContext'
import { getCourseWithCurriculum, getLesson } from '../services/courseService'
import { formatTimecode } from '../utils/format'
import { fadeIn } from '../utils/motion'

const TABS = [
  { value: 'visao-geral', label: 'Visão geral' },
  { value: 'materiais', label: 'Materiais' },
  { value: 'comentarios', label: 'Comentários' },
  { value: 'conteudo', label: 'Conteúdo' },
]

function LessonSkeleton() {
  return (
    <Box>
      <Skeleton variant="rounded" sx={{ aspectRatio: '16 / 9', borderRadius: 3 }} />
      <Skeleton width="55%" height={38} sx={{ mt: 3 }} />
      <Skeleton width="30%" height={20} />
      <Skeleton width="100%" height={16} sx={{ mt: 3 }} />
      <Skeleton width="85%" height={16} />
    </Box>
  )
}

export default function LessonPage() {
  const { courseId, lessonId } = useParams()
  const navigate = useNavigate()
  const { isCompleted, toggleLesson, setLessonCompleted, getCourseStats, markWatched } = useProgress()

  const [tab, setTab] = useState('visao-geral')

  const courseQuery = useAsync(() => getCourseWithCurriculum(courseId), [courseId])
  const lessonQuery = useAsync(() => getLesson(courseId, lessonId), [courseId, lessonId])

  const goToLesson = useCallback(
    (id) => {
      if (!id) return
      markWatched(courseId, id)
      navigate(`/cursos/${courseId}/aula/${id}`)
    },
    [courseId, markWatched, navigate],
  )

  return (
    <PageTransition maxWidth={1560}>
      <AsyncBoundary query={lessonQuery} skeleton={<LessonSkeleton />} errorTitle="Aula não encontrada">
        {({ lesson, module, previousLessonId, nextLessonId, position, total }) => {
          const course = courseQuery.data?.course
          const curriculum = courseQuery.data?.curriculum ?? []
          const stats = getCourseStats(courseId)
          const done = isCompleted(lesson.id)

          return (
            <>
              <Breadcrumb
                items={[
                  { label: 'Cursos', to: '/cursos' },
                  { label: course?.title ?? 'Curso', to: `/cursos/${courseId}` },
                  { label: lesson.title },
                ]}
              />
              <Box
                sx={{
                  display: 'grid',
                  gap: { xs: 3, lg: 3.5 },
                  gridTemplateColumns: { xs: '1fr', lg: 'minmax(0, 1fr) 340px' },
                  alignItems: 'start',
                }}
              >
                {/* Coluna principal */}
                <Box sx={{ minWidth: 0 }}>
                  <Box
                    sx={(theme) => ({
                      borderRadius: { xs: 0, md: `${theme.custom.radii.lg}px` },
                      overflow: 'hidden',
                      mx: { xs: -2, sm: -3, md: 0 },
                      boxShadow: theme.custom.elevation.hover,
                    })}
                  >
                    <VideoPlayer
                      key={lesson.id}
                      lesson={lesson}
                      course={course}
                      hasPrevious={Boolean(previousLessonId)}
                      hasNext={Boolean(nextLessonId)}
                      onPrevious={() => goToLesson(previousLessonId)}
                      onNext={() => goToLesson(nextLessonId)}
                      onEnded={() => setLessonCompleted(lesson.id, true)}
                    />
                  </Box>

                  {/* Cabeçalho da aula */}
                  <Stack
                    direction={{ xs: 'column', md: 'row' }}
                    spacing={2}
                    sx={{
                      justifyContent: "space-between",
                      alignItems: { md: 'flex-start' },
                      mt: 3
                    }}>
                    <Box sx={{ minWidth: 0 }}>
                      <Stack
                        direction="row"
                        spacing={1}
                        sx={{
                          alignItems: "center",
                          mb: 1
                        }}>
                        <Chip
                          label={`Aula ${position} de ${total}`}
                          size="small"
                          sx={(theme) => ({
                            fontWeight: 600,
                            color: 'primary.main',
                            bgcolor: theme.custom.primarySoft,
                          })}
                        />
                        {module && (
                          <Typography variant="caption" noWrap sx={{
                            color: "text.secondary"
                          }}>
                            {module.title}
                          </Typography>
                        )}
                      </Stack>

                      <Typography variant="h2" sx={{ fontSize: { xs: '1.5rem', md: '2rem' } }}>
                        {lesson.title}
                      </Typography>

                      <MetaRow
                        sx={{ mt: 1.5 }}
                        variant="body2"
                        items={[
                          { icon: LuClock, label: formatTimecode(lesson.duration) },
                          { icon: LuLayers, label: lesson.type === 'exercise' ? 'Exercício' : 'Vídeo-aula' },
                          lesson.attachments?.length > 0 && {
                            icon: LuPaperclip,
                            label: `${lesson.attachments.length} materiais`,
                          },
                        ]}
                      />
                    </Box>

                    <Button
                      variant={done ? 'outlined' : 'contained'}
                      color={done ? 'success' : 'primary'}
                      startIcon={done ? <LuCircleCheck size={16} /> : <LuCircleDot size={16} />}
                      onClick={() => toggleLesson(lesson.id)}
                      sx={{ flexShrink: 0 }}
                    >
                      {done ? 'Concluída' : 'Marcar como concluída'}
                    </Button>
                  </Stack>

                  {/* Navegação entre aulas */}
                  <Stack direction="row" spacing={1.5} sx={{ mt: 3 }}>
                    <Button
                      variant="outlined"
                      color="inherit"
                      startIcon={<LuArrowLeft size={15} />}
                      disabled={!previousLessonId}
                      onClick={() => goToLesson(previousLessonId)}
                    >
                      Anterior
                    </Button>
                    <Button
                      variant="outlined"
                      color="inherit"
                      endIcon={<LuArrowRight size={15} />}
                      disabled={!nextLessonId}
                      onClick={() => goToLesson(nextLessonId)}
                      sx={{ flex: { xs: 1, sm: 'unset' } }}
                    >
                      Próxima aula
                    </Button>
                  </Stack>

                  <Divider sx={{ mt: 3 }} />

                  {/* Abas */}
                  <Tabs
                    value={tab}
                    onChange={(_, value) => setTab(value)}
                    variant="scrollable"
                    scrollButtons="auto"
                    sx={{ borderBottom: '1px solid', borderColor: 'divider', mb: 3.5 }}
                  >
                    {TABS.map((item) => (
                      <Tab
                        key={item.value}
                        value={item.value}
                        label={item.label}
                        // A partir de lg o currículo já aparece na coluna lateral.
                        sx={item.value === 'conteudo' ? { display: { lg: 'none' } } : undefined}
                      />
                    ))}
                  </Tabs>

                  <AnimatePresence mode="wait">
                    <Box component={motion.div} key={tab} variants={fadeIn} initial="hidden" animate="visible">
                      {tab === 'visao-geral' && (
                        <Box>
                          <Typography variant="h5" sx={{ mb: 1.5 }}>
                            Sobre esta aula
                          </Typography>
                          <Typography variant="body1" sx={{
                            color: "text.secondary"
                          }}>
                            {lesson.description}
                          </Typography>

                          {course && (
                            <Surface sx={{ mt: 3.5 }}>
                              <Typography variant="subtitle2" sx={{ mb: 1 }}>
                                Sobre o curso
                              </Typography>
                              <Typography variant="body2" sx={{
                                color: "text.secondary"
                              }}>
                                {course.description}
                              </Typography>
                              <Button
                                size="small"
                                sx={{ mt: 1.5, ml: -1 }}
                                endIcon={<LuArrowRight size={14} />}
                                onClick={() => navigate(`/cursos/${courseId}`)}
                              >
                                Ver página do curso
                              </Button>
                            </Surface>
                          )}
                        </Box>
                      )}

                      {tab === 'materiais' && (
                        <Box>
                          <Typography variant="h5" sx={{ mb: 2 }}>
                            Materiais da aula
                          </Typography>
                          <LessonAttachments attachments={lesson.attachments} />
                        </Box>
                      )}

                      {tab === 'comentarios' && <CommentsSection lessonId={lesson.id} />}

                      {tab === 'conteudo' && (
                        <CurriculumPanel
                          curriculum={curriculum}
                          activeLessonId={lesson.id}
                          activeModuleId={lesson.moduleId}
                          stats={stats}
                          isCompleted={isCompleted}
                          onSelectLesson={goToLesson}
                          onToggleComplete={toggleLesson}
                        />
                      )}
                    </Box>
                  </AnimatePresence>
                </Box>

                {/* Coluna do currículo (telas largas) */}
                <Surface
                  sx={{
                    display: { xs: 'none', lg: 'block' },
                    position: 'sticky',
                    top: 92,
                    maxHeight: 'calc(100vh - 120px)',
                    overflowY: 'auto',
                  }}
                >
                  {courseQuery.loading ? (
                    <Stack spacing={1.5}>
                      <Skeleton height={28} width="60%" />
                      <Skeleton height={10} />
                      {Array.from({ length: 4 }, (_, index) => (
                        <Skeleton key={index} variant="rounded" height={64} />
                      ))}
                    </Stack>
                  ) : (
                    <CurriculumPanel
                      curriculum={curriculum}
                      activeLessonId={lesson.id}
                      activeModuleId={lesson.moduleId}
                      stats={stats}
                      isCompleted={isCompleted}
                      onSelectLesson={goToLesson}
                      onToggleComplete={toggleLesson}
                    />
                  )}
                </Surface>
              </Box>
            </>
          );
        }}
      </AsyncBoundary>
    </PageTransition>
  );
}
