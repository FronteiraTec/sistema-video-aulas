import { useState } from 'react'
import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import Tabs from '@mui/material/Tabs'
import Tab from '@mui/material/Tab'
import Skeleton from '@mui/material/Skeleton'
import { AnimatePresence, motion } from 'framer-motion'
import { LuAward, LuFlame, LuClock, LuGraduationCap, LuBookOpen } from 'react-icons/lu'

import { PageTransition } from '../components/common/PageTransition'
import { StaggerGroup } from '../components/common/StaggerGroup'
import { Breadcrumb } from '../components/common/Breadcrumb'
import { Surface } from '../components/common/Surface'
import { ProgressCard } from '../components/common/ProgressCard'
import { AsyncBoundary } from '../components/common/states/AsyncBoundary'
import { EmptyState } from '../components/common/states/EmptyState'
import { ProfileCard } from '../components/profile/ProfileCard'
import { CertificateCard } from '../components/profile/CertificateCard'
import { CourseGrid } from '../components/course/CourseGrid'

import { useAsync } from '../hooks/useAsync'
import { useProgress } from '../contexts/ProgressContext'
import { getProfile } from '../services/userService'
import { formatDecimal } from '../utils/format'
import { fadeIn, stagger } from '../utils/motion'

const TABS = [
  { value: 'visao-geral', label: 'Visão geral' },
  { value: 'cursos', label: 'Meus cursos' },
  { value: 'certificados', label: 'Certificados' },
]

function ProfileSkeleton() {
  return (
    <Box>
      <Skeleton variant="rounded" height={340} />
      <Skeleton variant="rounded" height={220} sx={{ mt: 3 }} />
    </Box>
  )
}

export default function ProfilePage() {
  const [tab, setTab] = useState('visao-geral')
  const query = useAsync(() => getProfile(), [])
  const { getCourseStats, totalCompleted } = useProgress()

  return (
    <PageTransition maxWidth={1100}>
      <Breadcrumb items={[{ label: 'Início', to: '/' }, { label: 'Perfil' }]} />
      <AsyncBoundary query={query} skeleton={<ProfileSkeleton />}>
        {({ user, stats, certificates, enrolledCourses }) => {
          const completedCourses = enrolledCourses.filter(
            (course) => getCourseStats(course.id).percent === 100,
          )

          const inProgress = enrolledCourses.filter((course) => {
            const percent = getCourseStats(course.id).percent
            return percent > 0 && percent < 100
          })

          const overall = enrolledCourses.length
            ? Math.round(
                enrolledCourses.reduce((sum, course) => sum + getCourseStats(course.id).percent, 0) /
                  enrolledCourses.length,
              )
            : 0

          return (
            <StaggerGroup delay={0.07}>
              <ProfileCard
                user={user}
                highlights={[
                  { label: 'Progresso geral', value: `${overall}%`, icon: LuGraduationCap },
                  { label: 'Horas estudadas', value: `${formatDecimal(stats.hoursStudied)}h`, icon: LuClock, color: '#0EA5E9' },
                  { label: 'Sequência atual', value: `${stats.streakDays} dias`, icon: LuFlame, color: '#EC4899' },
                  { label: 'Certificados', value: certificates.length, icon: LuAward, color: '#D98A0B' },
                ]}
              />
              <Tabs
                value={tab}
                onChange={(_, value) => setTab(value)}
                variant="scrollable"
                scrollButtons="auto"
                sx={{ mt: 4, mb: 3.5, borderBottom: '1px solid', borderColor: 'divider' }}
              >
                {TABS.map((item) => (
                  <Tab key={item.value} value={item.value} label={item.label} />
                ))}
              </Tabs>
              <AnimatePresence mode="wait">
                <Box component={motion.div} key={tab} variants={fadeIn} initial="hidden" animate="visible">
                  {tab === 'visao-geral' && (
                    <Box
                      sx={{
                        display: 'grid',
                        gap: 3,
                        gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' },
                      }}
                    >
                      <ProgressCard
                        title="Progresso geral"
                        description="Média de conclusão entre os cursos em que você está matriculado."
                        variant="ring"
                        value={overall}
                        items={[
                          { label: 'Cursos matriculados', value: enrolledCourses.length },
                          { label: 'Cursos concluídos', value: completedCourses.length },
                          { label: 'Aulas concluídas', value: totalCompleted },
                          { label: 'Recorde de sequência', value: `${stats.longestStreak} dias` },
                        ]}
                      />

                      <ProgressCard
                        title="Progresso por curso"
                        description="Onde você está em cada curso ativo."
                        items={enrolledCourses.map((course) => ({
                          label: course.title,
                          value: getCourseStats(course.id).percent,
                          color: course.category?.color,
                        }))}
                      />

                      <Surface sx={{ gridColumn: { md: 'span 2' } }}>
                        <Typography variant="h5" sx={{ mb: 2.5 }}>
                          Participação na comunidade
                        </Typography>
                        <Stack direction="row" spacing={4} useFlexGap sx={{
                          flexWrap: "wrap"
                        }}>
                          {[
                            { label: 'Comentários publicados', value: stats.commentsCount },
                            { label: 'Anotações feitas', value: stats.notesCount },
                            { label: 'Entre os mais constantes', value: `Top ${stats.rankPercentile}%` },
                          ].map((item) => (
                            <Box key={item.label}>
                              <Typography variant="h3">{item.value}</Typography>
                              <Typography variant="caption" sx={{
                                color: "text.secondary"
                              }}>
                                {item.label}
                              </Typography>
                            </Box>
                          ))}
                        </Stack>
                      </Surface>
                    </Box>
                  )}

                  {tab === 'cursos' && (
                    <Stack spacing={5}>
                      <Box>
                        <Typography variant="h4" sx={{ mb: 2.5 }}>
                          Em andamento ({inProgress.length})
                        </Typography>
                        {inProgress.length === 0 ? (
                          <Surface>
                            <EmptyState compact icon={LuBookOpen} title="Nenhum curso em andamento" />
                          </Surface>
                        ) : (
                          <CourseGrid courses={inProgress} columns={{ xs: '1fr', sm: 'repeat(2, 1fr)' }} />
                        )}
                      </Box>

                      <Box>
                        <Typography variant="h4" sx={{ mb: 2.5 }}>
                          Concluídos ({completedCourses.length})
                        </Typography>
                        {completedCourses.length === 0 ? (
                          <Surface>
                            <EmptyState
                              compact
                              icon={LuGraduationCap}
                              title="Nenhum curso concluído ainda"
                              description="Termine todas as aulas de um curso para vê-lo aqui."
                            />
                          </Surface>
                        ) : (
                          <CourseGrid courses={completedCourses} columns={{ xs: '1fr', sm: 'repeat(2, 1fr)' }} />
                        )}
                      </Box>
                    </Stack>
                  )}

                  {tab === 'certificados' &&
                    (certificates.length === 0 ? (
                      <Surface>
                        <EmptyState
                          icon={LuAward}
                          title="Você ainda não tem certificados"
                          description="Conclua 100% das aulas de um curso com certificado para receber o seu."
                        />
                      </Surface>
                    ) : (
                      <Stack component={motion.div} variants={stagger(0.06)} initial="hidden" animate="visible" spacing={2.5}>
                        {certificates.map((certificate) => (
                          <CertificateCard key={certificate.id} certificate={certificate} />
                        ))}
                      </Stack>
                    ))}
                </Box>
              </AnimatePresence>
            </StaggerGroup>
          );
        }}
      </AsyncBoundary>
    </PageTransition>
  );
}
