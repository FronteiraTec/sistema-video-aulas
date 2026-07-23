import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import Skeleton from '@mui/material/Skeleton'
import { motion } from 'framer-motion'
import { Link as RouterLink, useNavigate } from 'react-router-dom'
import { LuPlay, LuArrowRight, LuCalendarCheck } from 'react-icons/lu'

import { PageTransition } from '../components/common/PageTransition'
import { StaggerGroup } from '../components/common/StaggerGroup'
import { SectionHeader } from '../components/common/SectionHeader'
import { StatCard } from '../components/common/StatCard'
import { Surface } from '../components/common/Surface'
import { AsyncBoundary } from '../components/common/states/AsyncBoundary'
import { EmptyState } from '../components/common/states/EmptyState'
import { StatCardSkeleton } from '../components/common/states/Skeletons'
import { ContinueWatchingCard } from '../components/dashboard/ContinueWatchingCard'
import { WeeklyStudyChart } from '../components/dashboard/WeeklyStudyChart'
import { StudyHoursChart } from '../components/dashboard/StudyHoursChart'
import { CategoryBreakdown } from '../components/dashboard/CategoryBreakdown'
import { StudyCalendar } from '../components/dashboard/StudyCalendar'
import { ActivityFeed } from '../components/dashboard/ActivityFeed'

import { useAsync } from '../hooks/useAsync'
import { useUser } from '../contexts/UserContext'
import { useProgress } from '../contexts/ProgressContext'
import { getDashboardData } from '../services/userService'
import { formatDate, formatDecimal } from '../utils/format'
import { fadeUp } from '../utils/motion'

function DashboardSkeleton() {
  return (
    <Box>
      <StatCardSkeleton />
      <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' }, mt: 4 }}>
        {Array.from({ length: 4 }, (_, index) => (
          <Skeleton key={index} variant="rounded" height={300} />
        ))}
      </Box>
    </Box>
  )
}

/** Próximos compromissos — agenda simples ao lado do calendário. */
function UpcomingList({ items = [] }) {
  return (
    <Surface component={motion.div} variants={fadeUp}>
      <Typography variant="h5" sx={{ mb: 2.5 }}>
        Próximos compromissos
      </Typography>
      <Stack spacing={2}>
        {items.map((item) => (
          <Stack key={item.id} direction="row" spacing={1.75} sx={{
            alignItems: "flex-start"
          }}>
            <Box sx={{ color: 'text.disabled', mt: 0.25, display: 'grid', placeItems: 'center' }}>
              <LuCalendarCheck size={16} />
            </Box>
            <Box sx={{ minWidth: 0 }}>
              <Typography variant="body2" className="clamp-2" sx={{
                fontWeight: 600
              }}>
                {item.title}
              </Typography>
              <Typography variant="caption" sx={{
                color: "text.secondary"
              }}>
                {formatDate(item.date, { day: '2-digit', month: 'long', hour: '2-digit', minute: '2-digit' })}
              </Typography>
            </Box>
          </Stack>
        ))}
      </Stack>
    </Surface>
  );
}

export default function DashboardPage() {
  const navigate = useNavigate()
  const { user } = useUser()
  const { totalCompleted } = useProgress()
  const query = useAsync(() => getDashboardData(), [])

  const firstName = user.name.split(' ')[0]

  return (
    <PageTransition>
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={2}
        sx={{
          justifyContent: "space-between",
          alignItems: { sm: 'flex-end' },
          mb: 4
        }}>
        <Box>
          <Typography variant="h2">Olá, {firstName} 👋</Typography>
          <Typography
            variant="body1"
            sx={{
              color: "text.secondary",
              mt: 1
            }}>
            Você já concluiu {totalCompleted} aulas. Bom ritmo — continue de onde parou.
          </Typography>
        </Box>

        <Button
          component={RouterLink}
          to="/meu-aprendizado"
          variant="outlined"
          color="inherit"
          endIcon={<LuArrowRight size={15} />}
          sx={{ flexShrink: 0 }}
        >
          Meu aprendizado
        </Button>
      </Stack>
      <AsyncBoundary query={query} skeleton={<DashboardSkeleton />}>
        {(data) => (
          <Box>
            {/* Indicadores */}
            <StaggerGroup
              sx={{
                display: 'grid',
                gap: 2.5,
                gridTemplateColumns: { xs: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' },
                mb: { xs: 4, md: 5 },
              }}
            >
              <StatCard
                label="Progresso geral"
                value={data.stats.overallProgress}
                format="percent"
                icon="chart"
                hint={`${data.stats.coursesEnrolled} cursos em andamento`}
              />
              <StatCard
                label="Horas estudadas"
                value={formatDecimal(data.stats.hoursStudied)}
                suffix="h"
                icon="clock"
                trend={14}
                color="#0EA5E9"
              />
              <StatCard
                label="Sequência atual"
                value={data.stats.streakDays}
                suffix=" dias"
                icon="flame"
                color="#EC4899"
                hint={`Seu recorde é ${data.stats.longestStreak} dias`}
              />
              <StatCard
                label="Aulas concluídas"
                value={totalCompleted}
                icon="check"
                color="#0E9F6E"
                hint={`Top ${data.stats.rankPercentile}% da plataforma`}
              />
            </StaggerGroup>

            {/* Continuar assistindo */}
            <Box component="section" sx={{ mb: { xs: 4, md: 5 } }}>
              <SectionHeader
                title="Continue assistindo"
                description="Retome exatamente de onde você parou."
                actionTo="/meu-aprendizado"
                actionLabel="Ver tudo"
              />

              {data.continueWatching.length === 0 ? (
                <Surface>
                  <EmptyState
                    compact
                    icon={LuPlay}
                    title="Nada em andamento"
                    description="Escolha um curso no catálogo para começar a estudar."
                    actionLabel="Ver catálogo"
                    onAction={() => navigate('/cursos')}
                  />
                </Surface>
              ) : (
                <StaggerGroup
                  sx={{
                    display: 'grid',
                    gap: 2.5,
                    gridTemplateColumns: { xs: '1fr', lg: 'repeat(2, 1fr)' },
                  }}
                >
                  {data.continueWatching.map(({ course, lesson }) => (
                    <ContinueWatchingCard key={course.id} course={course} lesson={lesson} />
                  ))}
                </StaggerGroup>
              )}
            </Box>

            {/* Gráficos */}
            <StaggerGroup
              sx={{
                display: 'grid',
                gap: 3,
                gridTemplateColumns: { xs: '1fr', lg: 'repeat(2, 1fr)' },
                mb: 3,
              }}
            >
              <WeeklyStudyChart data={data.weeklyProgress} goalMinutes={data.stats.weeklyGoalMinutes} />
              <StudyHoursChart data={data.monthlyHours} />
            </StaggerGroup>

            <StaggerGroup
              sx={{
                display: 'grid',
                gap: 3,
                gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)', xl: 'repeat(4, 1fr)' },
              }}
            >
              <StudyCalendar studyDays={data.studyDays} streakDays={data.stats.streakDays} />
              <CategoryBreakdown data={data.categoryBreakdown} />
              <ActivityFeed activities={data.activities} />
              <UpcomingList items={data.upcoming} />
            </StaggerGroup>
          </Box>
        )}
      </AsyncBoundary>
    </PageTransition>
  );
}
