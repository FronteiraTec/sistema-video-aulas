import { useState } from 'react'
import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import Chip from '@mui/material/Chip'
import TextField from '@mui/material/TextField'
import MenuItem from '@mui/material/MenuItem'
import InputAdornment from '@mui/material/InputAdornment'
import { alpha } from '@mui/material/styles'
import { motion } from 'framer-motion'
import { LuSearch, LuPlus, LuMessagesSquare } from 'react-icons/lu'

import { PageTransition } from '../components/common/PageTransition'
import { Breadcrumb } from '../components/common/Breadcrumb'
import { AsyncBoundary } from '../components/common/states/AsyncBoundary'
import { EmptyState } from '../components/common/states/EmptyState'
import { ListSkeleton } from '../components/common/states/Skeletons'
import { ForumCard } from '../components/forum/ForumCard'
import { ForumSidebar } from '../components/forum/ForumSidebar'

import { useAsync } from '../hooks/useAsync'
import { useDebouncedValue } from '../hooks/useDebouncedValue'
import {
  listTopics,
  listForumCategories,
  getTopContributors,
  getTrendingTags,
} from '../services/forumService'
import { db } from '../services/db'
import { stagger } from '../utils/motion'
import { formatCompact, pluralize } from '../utils/format'

const sortOptions = [
  { value: 'recentes', label: 'Atividade recente' },
  { value: 'novos', label: 'Mais novos' },
  { value: 'populares', label: 'Mais curtidos' },
  { value: 'respondidos', label: 'Mais respondidos' },
]

const defaultFilters = { search: '', categoryId: 'todas', sort: 'recentes' }

export default function ForumPage() {
  const [filters, setFilters] = useState(defaultFilters)
  const debouncedSearch = useDebouncedValue(filters.search, 250)

  const topics = useAsync(
    () => listTopics({ ...filters, search: debouncedSearch }),
    [debouncedSearch, filters.categoryId, filters.sort],
  )
  const categories = useAsync(() => listForumCategories(), [])
  const contributors = useAsync(() => getTopContributors(5), [])
  const tags = useAsync(() => getTrendingTags(8), [])

  const update = (partial) => setFilters((current) => ({ ...current, ...partial }))

  const communityStats = [
    { label: 'Tópicos', value: db.forumTopics.length },
    { label: 'Membros', value: formatCompact(4280) },
    { label: 'Respostas', value: formatCompact(12400) },
  ]

  return (
    <PageTransition>
      <Breadcrumb items={[{ label: 'Início', to: '/' }, { label: 'Fórum' }]} />
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={2}
        sx={{
          justifyContent: "space-between",
          alignItems: { sm: 'flex-end' },
          mb: 4
        }}>
        <Box>
          <Typography variant="h2">Fórum da comunidade</Typography>
          <Typography
            variant="body1"
            sx={{
              color: "text.secondary",
              mt: 1,
              maxWidth: 620
            }}>
            Tire dúvidas, mostre seu trabalho e ajude quem está começando. Respostas costumam
            aparecer em poucas horas.
          </Typography>
        </Box>

        <Button variant="contained" startIcon={<LuPlus size={16} />} sx={{ flexShrink: 0 }}>
          Novo tópico
        </Button>
      </Stack>
      <Box
        sx={{
          display: 'grid',
          gap: { xs: 3, lg: 4 },
          gridTemplateColumns: { xs: '1fr', lg: 'minmax(0, 1fr) 320px' },
          alignItems: 'start',
        }}
      >
        <Box sx={{ minWidth: 0 }}>
          {/* Filtros */}
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ mb: 2.5 }}>
            <TextField
              fullWidth
              size="small"
              value={filters.search}
              placeholder="Buscar nos tópicos…"
              onChange={(event) => update({ search: event.target.value })}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <LuSearch size={15} style={{ opacity: 0.55 }} />
                    </InputAdornment>
                  ),
                },
              }}
            />
            <TextField
              select
              size="small"
              value={filters.sort}
              onChange={(event) => update({ sort: event.target.value })}
              sx={{ minWidth: 190 }}
            >
              {sortOptions.map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </TextField>
          </Stack>

          <Stack
            direction="row"
            spacing={1}
            useFlexGap
            sx={{
              flexWrap: "wrap",
              mb: 3
            }}>
            <Chip
              label="Todas"
              onClick={() => update({ categoryId: 'todas' })}
              sx={(theme) => ({
                fontWeight: 600,
                color: filters.categoryId === 'todas' ? 'primary.main' : 'text.secondary',
                bgcolor: filters.categoryId === 'todas' ? theme.custom.primarySoft : 'transparent',
                border: '1px solid',
                borderColor: filters.categoryId === 'todas' ? 'primary.main' : 'divider',
              })}
            />

            {(categories.data ?? []).map((category) => {
              const selected = filters.categoryId === category.id
              return (
                <Chip
                  key={category.id}
                  label={`${category.name} (${category.topicsCount})`}
                  onClick={() => update({ categoryId: category.id })}
                  sx={{
                    fontWeight: 600,
                    color: selected ? category.color : 'text.secondary',
                    bgcolor: selected ? alpha(category.color, 0.12) : 'transparent',
                    border: '1px solid',
                    borderColor: selected ? alpha(category.color, 0.35) : 'divider',
                    '&:hover': { bgcolor: alpha(category.color, selected ? 0.18 : 0.08) },
                  }}
                />
              )
            })}
          </Stack>

          {!topics.loading && !topics.error && (
            <Typography
              variant="body2"
              sx={{
                color: "text.secondary",
                mb: 2
              }}>
              {pluralize(topics.data?.length ?? 0, 'tópico', 'tópicos')}
            </Typography>
          )}

          <AsyncBoundary
            query={topics}
            skeleton={<ListSkeleton count={5} height={150} />}
            isEmpty={(data) => data.length === 0}
            empty={
              <EmptyState
                icon={LuMessagesSquare}
                title="Nenhum tópico por aqui"
                description="Ajuste a busca ou seja a primeira pessoa a abrir uma discussão nesta categoria."
                actionLabel="Limpar filtros"
                onAction={() => setFilters(defaultFilters)}
              />
            }
          >
            {(data) => (
              <Stack component={motion.div} variants={stagger(0.05)} initial="hidden" animate="visible" spacing={2}>
                {data.map((topic) => (
                  <ForumCard key={topic.id} topic={topic} />
                ))}
              </Stack>
            )}
          </AsyncBoundary>
        </Box>

        <Box
          component={motion.div}
          variants={stagger(0.06)}
          initial="hidden"
          animate="visible"
          sx={{ display: { xs: 'none', lg: 'block' } }}
        >
          <ForumSidebar
            contributors={contributors.data ?? []}
            tags={tags.data ?? []}
            stats={communityStats}
          />
        </Box>
      </Box>
    </PageTransition>
  );
}
