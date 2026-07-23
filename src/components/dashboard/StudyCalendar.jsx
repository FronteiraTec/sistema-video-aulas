import { useMemo } from 'react'
import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import Tooltip from '@mui/material/Tooltip'
import { alpha } from '@mui/material/styles'
import { motion } from 'framer-motion'
import { LuFlame } from 'react-icons/lu'

import { Surface } from '../common/Surface'
import { fadeUp } from '../../utils/motion'
import { formatDate } from '../../utils/format'

const WEEKDAYS = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S']

/** Monta a grade do mês, com células vazias antes do primeiro dia. */
function buildMonthGrid(reference) {
  const year = reference.getFullYear()
  const month = reference.getMonth()
  const firstWeekday = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()

  const cells = Array.from({ length: firstWeekday }, () => null)
  for (let day = 1; day <= daysInMonth; day += 1) {
    const date = new Date(year, month, day)
    const iso = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
    cells.push({ day, iso, date })
  }
  return cells
}

/** Calendário simples do mês com os dias em que houve estudo. */
export function StudyCalendar({ studyDays = [], streakDays, referenceDate = new Date('2026-07-22T12:00:00') }) {
  const cells = useMemo(() => buildMonthGrid(referenceDate), [referenceDate])
  const studied = useMemo(() => new Set(studyDays), [studyDays])

  const todayIso = `${referenceDate.getFullYear()}-${String(referenceDate.getMonth() + 1).padStart(2, '0')}-${String(
    referenceDate.getDate(),
  ).padStart(2, '0')}`

  return (
    <Surface component={motion.div} variants={fadeUp}>
      <Stack
        direction="row"
        sx={{
          justifyContent: "space-between",
          alignItems: "center",
          mb: 2.5
        }}>
        <Box>
          <Typography variant="h5" sx={{ textTransform: 'capitalize' }}>
            {formatDate(referenceDate.toISOString(), { month: 'long', year: 'numeric' })}
          </Typography>
          <Typography
            variant="body2"
            sx={{
              color: "text.secondary",
              mt: 0.25
            }}>
            {studyDays.length} dias de estudo neste mês
          </Typography>
        </Box>

        {streakDays > 0 && (
          <Stack
            direction="row"
            spacing={0.75}
            sx={[{
              alignItems: "center"
            }, (theme) => ({
              px: 1.25,
              py: 0.625,
              borderRadius: 999,
              color: 'secondary.main',
              bgcolor: alpha(theme.palette.secondary.main, 0.12),
            })]}>
            <LuFlame size={14} />
            <Typography variant="caption" sx={{
              fontWeight: 700
            }}>
              {streakDays} dias
            </Typography>
          </Stack>
        )}
      </Stack>
      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 0.75 }}>
        {WEEKDAYS.map((weekday, index) => (
          <Typography
            key={`${weekday}-${index}`}
            variant="caption"
            sx={{
              color: "text.disabled",
              textAlign: 'center',
              fontWeight: 600,
              pb: 0.5
            }}>
            {weekday}
          </Typography>
        ))}

        {cells.map((cell, index) => {
          if (!cell) return <Box key={`vazio-${index}`} />

          const didStudy = studied.has(cell.iso)
          const isToday = cell.iso === todayIso

          return (
            <Tooltip
              key={cell.iso}
              title={
                didStudy
                  ? `Você estudou em ${formatDate(cell.iso, { day: '2-digit', month: 'long' })}`
                  : formatDate(cell.iso, { day: '2-digit', month: 'long' })
              }
            >
              <Box
                component={motion.div}
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.25, delay: index * 0.008 }}
                sx={(theme) => ({
                  aspectRatio: '1',
                  borderRadius: `${theme.custom.radii.sm}px`,
                  display: 'grid',
                  placeItems: 'center',
                  fontSize: '0.75rem',
                  fontWeight: didStudy ? 700 : 500,
                  cursor: 'default',
                  color: didStudy ? theme.palette.primary.contrastText : theme.palette.text.disabled,
                  bgcolor: didStudy ? theme.palette.primary.main : alpha(theme.palette.text.secondary, 0.07),
                  border: isToday ? '2px solid' : 'none',
                  borderColor: 'secondary.main',
                  transition: 'transform .18s ease',
                  '&:hover': { transform: 'scale(1.08)' },
                })}
              >
                {cell.day}
              </Box>
            </Tooltip>
          )
        })}
      </Box>
      <Stack
        direction="row"
        spacing={2}
        sx={{
          alignItems: "center",
          mt: 2.5
        }}>
        <Stack direction="row" spacing={0.75} sx={{
          alignItems: "center"
        }}>
          <Box sx={{ width: 10, height: 10, borderRadius: '3px', bgcolor: 'primary.main' }} />
          <Typography variant="caption" sx={{
            color: "text.secondary"
          }}>
            Dia com estudo
          </Typography>
        </Stack>
        <Stack direction="row" spacing={0.75} sx={{
          alignItems: "center"
        }}>
          <Box
            sx={{ width: 10, height: 10, borderRadius: '3px', border: '2px solid', borderColor: 'secondary.main' }}
          />
          <Typography variant="caption" sx={{
            color: "text.secondary"
          }}>
            Hoje
          </Typography>
        </Stack>
      </Stack>
    </Surface>
  );
}
