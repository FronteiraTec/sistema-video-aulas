import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import Divider from '@mui/material/Divider'
import Skeleton from '@mui/material/Skeleton'
import { alpha } from '@mui/material/styles'
import { motion } from 'framer-motion'
import { useNavigate, useParams } from 'react-router-dom'
import {
  LuPlay,
  LuStar,
  LuUsers,
  LuClock,
  LuLayers,
  LuBookOpen,
  LuAward,
  LuCircleCheck,
  LuGlobe,
  LuDownload,
} from 'react-icons/lu'

import { PageTransition } from '../components/common/PageTransition'
import { Breadcrumb } from '../components/common/Breadcrumb'
import { Surface } from '../components/common/Surface'
import { Thumbnail } from '../components/common/Thumbnail'
import { CategoryChip } from '../components/common/CategoryChip'
import { MetaRow } from '../components/common/MetaRow'
import { ProgressBar } from '../components/common/ProgressBar'
import { SectionHeader } from '../components/common/SectionHeader'
import { AsyncBoundary } from '../components/common/states/AsyncBoundary'
import { UserAvatar } from '../components/common/UserAvatar'
import { ModuleAccordion } from '../components/course/ModuleAccordion'
import { InstructorCard } from '../components/course/InstructorCard'
import { CourseGrid } from '../components/course/CourseGrid'

import { useAsync } from '../hooks/useAsync'
import { useProgress } from '../contexts/ProgressContext'
import { getCourseWithCurriculum, getRelatedCourses } from '../services/courseService'
import { formatDuration, formatCompact, formatDecimal, formatDate } from '../utils/format'
import { fadeUp } from '../utils/motion'

function CourseDetailSkeleton() {
  return (
    <Box>
      <Skeleton width={220} height={20} />
      <Skeleton width="70%" height={54} sx={{ mt: 2 }} />
      <Skeleton width="50%" height={28} />
      <Skeleton variant="rounded" height={280} sx={{ mt: 4 }} />
    </Box>
  )
}

/** Cartão lateral fixo com resumo e ação principal. */
function CourseSidebar({ course, stats, onStart }) {
  const includes = [
    { icon: LuClock, label: `${formatDuration(course.duration)} de vídeo` },
    { icon: LuLayers, label: `${course.modulesCount} módulos · ${course.lessonsCount} aulas` },
    { icon: LuDownload, label: 'Materiais para download' },
    { icon: LuGlobe, label: `Idioma: ${course.language}` },
    course.certificate && { icon: LuAward, label: 'Certificado de conclusão' },
  ].filter(Boolean)

  return (
    <Surface component={motion.aside} variants={fadeUp} padding={0} sx={{ overflow: 'hidden', position: 'sticky', top: 92 }}>
      <Thumbnail course={course} ratio="16 / 9" glyphSize={44} />
      <Box sx={{ p: 3 }}>
        {course.enrolled ? (
          <>
            <ProgressBar
              value={stats.percent}
              label={`${stats.completed} de ${stats.total} aulas concluídas`}
              showValue
            />
            <Typography
              variant="caption"
              sx={{
                color: "text.secondary",
                display: 'block',
                mt: 1
              }}>
              Faltam {formatDuration(stats.remainingSeconds)} para concluir
            </Typography>
          </>
        ) : (
          <Typography variant="h4">Curso gratuito</Typography>
        )}

        <Button fullWidth variant="contained" size="large" startIcon={<LuPlay size={16} />} onClick={onStart} sx={{ mt: 2.5 }}>
          {stats.completed > 0 ? 'Continuar curso' : 'Começar a assistir'}
        </Button>

        <Divider sx={{ my: 2.5 }} />

        <Typography variant="subtitle2" sx={{ mb: 1.5 }}>
          Este curso inclui
        </Typography>

        <Stack spacing={1.25}>
          {includes.map(({ icon: Icon, label }) => (
            <Stack key={label} direction="row" spacing={1.25} sx={{
              alignItems: "center"
            }}>
              <Box sx={{ color: 'text.disabled', display: 'grid', placeItems: 'center' }}>
                <Icon size={15} />
              </Box>
              <Typography variant="body2" sx={{
                color: "text.secondary"
              }}>
                {label}
              </Typography>
            </Stack>
          ))}
        </Stack>
      </Box>
    </Surface>
  );
}

export default function CourseDetailPage() {
  const { courseId } = useParams()
  const navigate = useNavigate()
  const { getCourseStats, getResumeLessonId, isCompleted, toggleLesson } = useProgress()

  const query = useAsync(() => getCourseWithCurriculum(courseId), [courseId])
  const related = useAsync(() => getRelatedCourses(courseId, 3), [courseId])

  const openLesson = (lessonId) => navigate(`/cursos/${courseId}/aula/${lessonId}`)

  return (
    <PageTransition>
      <AsyncBoundary query={query} skeleton={<CourseDetailSkeleton />} errorTitle="Curso não encontrado">
        {({ course, curriculum }) => {
          const stats = getCourseStats(course.id)

          return (
            <>
              <Breadcrumb
                items={[
                  { label: 'Início', to: '/' },
                  { label: 'Cursos', to: '/cursos' },
                  { label: course.title },
                ]}
              />
              <Box
                sx={{
                  display: 'grid',
                  gap: { xs: 4, lg: 6 },
                  gridTemplateColumns: { xs: '1fr', lg: 'minmax(0, 1fr) 360px' },
                  alignItems: 'start',
                }}
              >
                <Box component={motion.div} variants={fadeUp}>
                  <Stack
                    direction="row"
                    spacing={1}
                    sx={{
                      alignItems: "center",
                      mb: 2
                    }}>
                    <CategoryChip category={course.category} withIcon />
                    <Typography variant="caption" sx={{
                      color: "text.disabled"
                    }}>
                      Atualizado em {formatDate(course.updatedAt, { month: 'long', year: 'numeric' })}
                    </Typography>
                  </Stack>

                  <Typography variant="h1" sx={{ fontSize: { xs: '2rem', md: '2.75rem' } }}>
                    {course.title}
                  </Typography>

                  <Typography
                    variant="body1"
                    sx={{
                      color: "text.secondary",
                      mt: 2,
                      fontSize: '1.0625rem',
                      maxWidth: 640
                    }}>
                    {course.tagline}
                  </Typography>

                  <MetaRow
                    variant="body2"
                    size={15}
                    spacing={2.5}
                    sx={{ mt: 3 }}
                    items={[
                      { icon: LuStar, label: `${formatDecimal(course.rating)} (${formatCompact(course.reviewsCount)})`, color: 'warning.main' },
                      { icon: LuUsers, label: `${formatCompact(course.studentsCount)} alunos` },
                      { icon: LuClock, label: formatDuration(course.duration) },
                      { icon: LuBookOpen, label: `${course.lessonsCount} aulas` },
                      { icon: LuLayers, label: course.level },
                    ]}
                  />

                  <Stack
                    direction="row"
                    spacing={1.5}
                    sx={{
                      alignItems: "center",
                      mt: 3
                    }}>
                    <UserAvatar user={course.instructor} size={40} />
                    <Box>
                      <Typography variant="subtitle2" sx={{
                        color: "text.primary"
                      }}>
                        {course.instructor?.name}
                      </Typography>
                      <Typography variant="caption" sx={{
                        color: "text.secondary"
                      }}>
                        {course.instructor?.title}
                      </Typography>
                    </Box>
                  </Stack>

                  <Divider sx={{ my: 4 }} />

                  {/* Sobre o curso */}
                  <Typography variant="h3" sx={{ mb: 2 }}>
                    Sobre este curso
                  </Typography>
                  <Typography variant="body1" sx={{
                    color: "text.secondary"
                  }}>
                    {course.description}
                  </Typography>

                  {/* O que você vai aprender */}
                  <Surface sx={{ mt: 4 }}>
                    <Typography variant="h5" sx={{ mb: 2.5 }}>
                      O que você vai aprender
                    </Typography>
                    <Box
                      sx={{
                        display: 'grid',
                        gap: 1.75,
                        gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)' },
                      }}
                    >
                      {course.outcomes?.map((outcome) => (
                        <Stack key={outcome} direction="row" spacing={1.25} sx={{
                          alignItems: "flex-start"
                        }}>
                          <Box sx={{ color: 'success.main', mt: 0.25, display: 'grid', placeItems: 'center' }}>
                            <LuCircleCheck size={16} />
                          </Box>
                          <Typography variant="body2" sx={{
                            color: "text.secondary"
                          }}>
                            {outcome}
                          </Typography>
                        </Stack>
                      ))}
                    </Box>
                  </Surface>

                  {/* Conteúdo */}
                  <Box sx={{ mt: 5 }}>
                    <Stack
                      direction="row"
                      spacing={1.5}
                      sx={{
                        alignItems: "baseline",
                        mb: 2.5
                      }}>
                      <Typography variant="h3">Conteúdo do curso</Typography>
                      <Typography variant="body2" sx={{
                        color: "text.secondary"
                      }}>
                        {course.modulesCount} módulos · {course.lessonsCount} aulas ·{' '}
                        {formatDuration(course.duration)}
                      </Typography>
                    </Stack>

                    <Stack spacing={1.5}>
                      {curriculum.map((module, index) => (
                        <ModuleAccordion
                          key={module.id}
                          module={module}
                          index={index + 1}
                          defaultExpanded={index === 0}
                          isCompleted={isCompleted}
                          onSelectLesson={openLesson}
                          onToggleComplete={toggleLesson}
                        />
                      ))}
                    </Stack>
                  </Box>

                  {/* Requisitos */}
                  {course.requirements?.length > 0 && (
                    <Box sx={{ mt: 5 }}>
                      <Typography variant="h3" sx={{ mb: 2 }}>
                        Requisitos
                      </Typography>
                      <Stack component="ul" spacing={1} sx={{ pl: 2.5, m: 0 }}>
                        {course.requirements.map((requirement) => (
                          <Typography key={requirement} component="li" variant="body2" sx={{
                            color: "text.secondary"
                          }}>
                            {requirement}
                          </Typography>
                        ))}
                      </Stack>
                    </Box>
                  )}

                  <Box sx={{ mt: 5 }}>
                    <Typography variant="h3" sx={{ mb: 2 }}>
                      Quem ensina
                    </Typography>
                    <InstructorCard instructor={course.instructor} />
                  </Box>
                </Box>

                <Box sx={{ display: { xs: 'none', lg: 'block' } }}>
                  <CourseSidebar
                    course={course}
                    stats={stats}
                    onStart={() => openLesson(getResumeLessonId(course.id))}
                  />
                </Box>
              </Box>
              {/* Ação fixa no mobile */}
              <Box
                sx={(theme) => ({
                  display: { lg: 'none' },
                  position: 'sticky',
                  bottom: 0,
                  mx: { xs: -2, sm: -3 },
                  mt: 5,
                  px: { xs: 2, sm: 3 },
                  py: 2,
                  borderTop: '1px solid',
                  borderColor: 'divider',
                  bgcolor: alpha(theme.palette.background.paper, 0.92),
                  backdropFilter: 'blur(10px)',
                  zIndex: 2,
                })}
              >
                <Button
                  fullWidth
                  variant="contained"
                  size="large"
                  startIcon={<LuPlay size={16} />}
                  onClick={() => openLesson(getResumeLessonId(course.id))}
                >
                  {stats.completed > 0 ? 'Continuar curso' : 'Começar a assistir'}
                </Button>
              </Box>
              {/* Relacionados */}
              <Box component="section" sx={{ mt: { xs: 6, md: 9 } }}>
                <SectionHeader title="Continue aprendendo" description="Cursos que combinam com o que você está estudando." />
                <AsyncBoundary query={related} isEmpty={(data) => data.length === 0}>
                  {(data) => <CourseGrid courses={data} />}
                </AsyncBoundary>
              </Box>
            </>
          );
        }}
      </AsyncBoundary>
    </PageTransition>
  );
}
