import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Chip from '@mui/material/Chip'
import TextField from '@mui/material/TextField'
import InputAdornment from '@mui/material/InputAdornment'
import MenuItem from '@mui/material/MenuItem'
import IconButton from '@mui/material/IconButton'
import { LuSearch, LuX } from 'react-icons/lu'

import { CategoryChip } from '../common/CategoryChip'

const levels = ['todos', 'Iniciante', 'Intermediário', 'Avançado']

const sortOptions = [
  { value: 'relevantes', label: 'Mais relevantes' },
  { value: 'recentes', label: 'Mais recentes' },
  { value: 'avaliados', label: 'Melhor avaliados' },
  { value: 'duracao', label: 'Menor duração' },
]

/** Barra de filtros da listagem de cursos. */
export function CourseFilters({ categories = [], filters, onChange }) {
  const update = (partial) => onChange({ ...filters, ...partial })

  return (
    <Box sx={{ mb: 4 }}>
      <Stack direction={{ xs: 'column', md: 'row' }} spacing={1.5} sx={{ mb: 2.5 }}>
        <TextField
          fullWidth
          size="small"
          value={filters.search}
          placeholder="Buscar por título, instrutor ou tema…"
          onChange={(event) => update({ search: event.target.value })}
          sx={{ maxWidth: { md: 420 } }}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <LuSearch size={15} style={{ opacity: 0.55 }} />
                </InputAdornment>
              ),
              endAdornment: filters.search ? (
                <InputAdornment position="end">
                  <IconButton size="small" onClick={() => update({ search: '' })} aria-label="Limpar busca">
                    <LuX size={13} />
                  </IconButton>
                </InputAdornment>
              ) : null,
            },
          }}
        />

        <Box sx={{ flex: 1 }} />

        <TextField
          select
          size="small"
          label="Nível"
          value={filters.level}
          onChange={(event) => update({ level: event.target.value })}
          sx={{ minWidth: 158 }}
        >
          {levels.map((level) => (
            <MenuItem key={level} value={level}>
              {level === 'todos' ? 'Todos os níveis' : level}
            </MenuItem>
          ))}
        </TextField>

        <TextField
          select
          size="small"
          label="Ordenar"
          value={filters.sort}
          onChange={(event) => update({ sort: event.target.value })}
          sx={{ minWidth: 178 }}
        >
          {sortOptions.map((option) => (
            <MenuItem key={option.value} value={option.value}>
              {option.label}
            </MenuItem>
          ))}
        </TextField>
      </Stack>
      <Stack direction="row" spacing={1} useFlexGap sx={{
        flexWrap: "wrap"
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

        {categories.map((category) => (
          <CategoryChip
            key={category.id}
            category={category}
            withIcon
            selected={filters.categoryId === category.id}
            onClick={() => update({ categoryId: category.id })}
          />
        ))}
      </Stack>
    </Box>
  );
}
