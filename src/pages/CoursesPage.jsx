import { useEffect, useState } from 'react'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import { useSearchParams } from 'react-router-dom'
import { LuLibraryBig } from 'react-icons/lu'

import { PageTransition } from '../components/common/PageTransition'
import { Breadcrumb } from '../components/common/Breadcrumb'
import { AsyncBoundary } from '../components/common/states/AsyncBoundary'
import { EmptyState } from '../components/common/states/EmptyState'
import { CourseGridSkeleton } from '../components/common/states/Skeletons'
import { CourseGrid } from '../components/course/CourseGrid'
import { CourseFilters } from '../components/course/CourseFilters'

import { useAsync } from '../hooks/useAsync'
import { useDebouncedValue } from '../hooks/useDebouncedValue'
import { listCourses, listCategories } from '../services/courseService'
import { db } from '../services/db'
import { pluralize } from '../utils/format'

const defaultFilters = { search: '', categoryId: 'todas', level: 'todos', sort: 'relevantes' }

export default function CoursesPage() {
  const [searchParams, setSearchParams] = useSearchParams()

  // A categoria também chega pela URL (links vindos da Home).
  const [filters, setFilters] = useState(() => ({
    ...defaultFilters,
    categoryId: db.getCategory(searchParams.get('categoria'))?.id ?? 'todas',
  }))

  const debouncedSearch = useDebouncedValue(filters.search, 250)

  const categories = useAsync(() => listCategories(), [])
  const courses = useAsync(
    () => listCourses({ ...filters, search: debouncedSearch }),
    [debouncedSearch, filters.categoryId, filters.level, filters.sort],
  )

  // Mantém a URL em sincronia com o filtro de categoria.
  useEffect(() => {
    const slug = db.getCategory(filters.categoryId)?.slug
    setSearchParams(slug ? { categoria: slug } : {}, { replace: true })
  }, [filters.categoryId, setSearchParams])

  const hasActiveFilters =
    filters.search !== '' || filters.categoryId !== 'todas' || filters.level !== 'todos'

  return (
    <PageTransition>
      <Breadcrumb items={[{ label: 'Início', to: '/' }, { label: 'Cursos' }]} />
      <Box sx={{ mb: 4 }}>
        <Typography variant="h2">Catálogo de cursos</Typography>
        <Typography
          variant="body1"
          sx={{
            color: "text.secondary",
            mt: 1,
            maxWidth: 640
          }}>
          {db.courses.length} cursos em vídeo com projetos práticos, materiais para download e
          acesso vitalício.
        </Typography>
      </Box>
      <CourseFilters categories={categories.data ?? []} filters={filters} onChange={setFilters} />
      {!courses.loading && !courses.error && (
        <Typography
          variant="body2"
          sx={{
            color: "text.secondary",
            mb: 2.5
          }}>
          {pluralize(courses.data?.length ?? 0, 'curso encontrado', 'cursos encontrados')}
        </Typography>
      )}
      <AsyncBoundary
        query={courses}
        skeleton={<CourseGridSkeleton count={6} />}
        isEmpty={(data) => data.length === 0}
        empty={
          <EmptyState
            icon={LuLibraryBig}
            title="Nenhum curso corresponde aos filtros"
            description="Tente remover algum filtro ou buscar por outro termo."
            actionLabel={hasActiveFilters ? 'Limpar filtros' : undefined}
            onAction={hasActiveFilters ? () => setFilters(defaultFilters) : undefined}
          />
        }
      >
        {(data) => <CourseGrid courses={data} />}
      </AsyncBoundary>
    </PageTransition>
  );
}
