import Box from '@mui/material/Box'
import { useNavigate } from 'react-router-dom'
import { LuLibraryBig } from 'react-icons/lu'

import { PageTransition } from '../components/common/PageTransition'
import { SectionHeader } from '../components/common/SectionHeader'
import { StatCard } from '../components/common/StatCard'
import { AsyncBoundary } from '../components/common/states/AsyncBoundary'
import { EmptyState } from '../components/common/states/EmptyState'
import { CourseGridSkeleton, StatCardSkeleton } from '../components/common/states/Skeletons'
import { CourseGrid } from '../components/course/CourseGrid'
import { HeroBanner } from '../components/home/HeroBanner'
import { CategoryGrid } from '../components/home/CategoryGrid'
import { CtaBanner } from '../components/home/CtaBanner'

import { useAsync } from '../hooks/useAsync'
import { useProgress } from '../contexts/ProgressContext'
import {
  getFeaturedCourses,
  getLatestCourses,
  listCategories,
  getEnrolledCourses,
} from '../services/courseService'
import { getPlatformStats } from '../services/userService'

export default function HomePage() {
  const navigate = useNavigate()
  const { getCourseStats, getResumeLessonId } = useProgress()

  const featured = useAsync(() => getFeaturedCourses(3), [])
  const latest = useAsync(() => getLatestCourses(3), [])
  const categories = useAsync(() => listCategories(), [])
  const platform = useAsync(() => getPlatformStats(), [])
  const enrolled = useAsync(() => getEnrolledCourses(), [])

  const heroCourse = enrolled.data?.[0] ?? featured.data?.[0] ?? null

  const continueWatching = () => {
    if (!heroCourse) return navigate('/cursos')
    navigate(`/cursos/${heroCourse.id}/aula/${getResumeLessonId(heroCourse.id)}`)
  }

  return (
    <PageTransition>
      <HeroBanner
        course={heroCourse}
        stats={heroCourse ? getCourseStats(heroCourse.id) : { completed: 0, total: 0, percent: 0 }}
        onContinue={continueWatching}
      />

      {/* Números da plataforma */}
      <Box component="section" sx={{ mb: { xs: 6, md: 9 } }}>
        <AsyncBoundary query={platform} skeleton={<StatCardSkeleton />}>
          {(stats) => (
            <Box
              sx={{
                display: 'grid',
                gap: 2.5,
                gridTemplateColumns: { xs: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' },
              }}
            >
              {stats.map((stat) => (
                <StatCard key={stat.id} {...stat} />
              ))}
            </Box>
          )}
        </AsyncBoundary>
      </Box>

      {/* Categorias */}
      <Box component="section" sx={{ mb: { xs: 6, md: 9 } }}>
        <SectionHeader
          overline="Explore"
          title="Categorias"
          description="Escolha uma área e comece por onde faz mais sentido para você agora."
          actionTo="/cursos"
          actionLabel="Ver catálogo"
        />
        <AsyncBoundary query={categories} skeleton={<StatCardSkeleton count={4} />}>
          {(data) => <CategoryGrid categories={data} />}
        </AsyncBoundary>
      </Box>

      {/* Destaques */}
      <Box component="section" sx={{ mb: { xs: 6, md: 9 } }}>
        <SectionHeader
          overline="Seleção da escola"
          title="Cursos em destaque"
          description="Os cursos com melhor avaliação e mais concluídos pelos alunos."
          actionTo="/cursos"
        />
        <AsyncBoundary
          query={featured}
          skeleton={<CourseGridSkeleton count={3} />}
          isEmpty={(data) => data.length === 0}
          empty={
            <EmptyState
              icon={LuLibraryBig}
              title="Nenhum curso em destaque"
              description="Assim que novos cursos forem publicados, eles aparecem aqui."
            />
          }
        >
          {(data) => <CourseGrid courses={data} />}
        </AsyncBoundary>
      </Box>

      {/* Últimos publicados */}
      <Box component="section" sx={{ mb: { xs: 6, md: 9 } }}>
        <SectionHeader
          overline="Novidades"
          title="Últimos cursos publicados"
          description="Conteúdo novo entra toda semana — estes são os mais recentes."
          actionTo="/cursos"
        />
        <AsyncBoundary
          query={latest}
          skeleton={<CourseGridSkeleton count={3} />}
          isEmpty={(data) => data.length === 0}
          empty={<EmptyState icon={LuLibraryBig} title="Nada publicado ainda" />}
        >
          {(data) => <CourseGrid courses={data} />}
        </AsyncBoundary>
      </Box>

      <CtaBanner />
    </PageTransition>
  )
}
