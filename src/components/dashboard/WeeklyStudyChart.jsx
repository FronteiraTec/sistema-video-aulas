import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { motion } from 'framer-motion'
import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

import { Surface } from '../common/Surface'
import { ChartTooltip, ChartDataTable } from './chartTheme'
import { useChartTheme } from './chartTokens'
import { fadeUp } from '../../utils/motion'
import { formatMinutes, formatDate } from '../../utils/format'

/**
 * Minutos estudados por dia na semana. Série única — sem legenda, sem segundo
 * eixo. Rotulamos apenas o melhor dia; o restante fica no eixo e no tooltip.
 */
export function WeeklyStudyChart({ data = [], goalMinutes }) {
  const chart = useChartTheme()

  const total = data.reduce((sum, item) => sum + item.minutes, 0)
  const best = data.reduce((max, item) => (item.minutes > (max?.minutes ?? 0) ? item : max), null)

  const points = data.map((item) => ({
    ...item,
    fullLabel: formatDate(item.date, { weekday: 'long', day: '2-digit', month: 'short' }),
  }))

  return (
    <Surface component={motion.div} variants={fadeUp}>
      <Stack
        direction="row"
        sx={{
          justifyContent: "space-between",
          alignItems: "flex-start",
          mb: 0.5
        }}>
        <Box>
          <Typography variant="h5">Progresso semanal</Typography>
          <Typography
            variant="body2"
            sx={{
              color: "text.secondary",
              mt: 0.5
            }}>
            {formatMinutes(total)} estudados nos últimos 7 dias
            {best && ` · melhor dia: ${best.day}`}
          </Typography>
        </Box>
      </Stack>
      <Box sx={{ height: 220, mt: 2.5, mx: -1 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={points} margin={{ top: 16, right: 8, bottom: 0, left: -18 }} barCategoryGap="28%">
            <CartesianGrid stroke={chart.grid} strokeWidth={1} vertical={false} />

            <XAxis dataKey="day" {...chart.axis} />
            <YAxis {...chart.axis} width={44} tickFormatter={(value) => `${value}m`} />

            <Tooltip
              cursor={{ fill: chart.cursor }}
              content={<ChartTooltip formatValue={(value) => formatMinutes(value)} seriesLabel="estudados" />}
            />

            <Bar dataKey="minutes" radius={[4, 4, 0, 0]} maxBarSize={24} isAnimationActive>
              {points.map((point) => (
                <Cell
                  key={point.date}
                  fill={chart.series}
                  // O dia de maior estudo fica opaco; os demais recuam um pouco.
                  fillOpacity={best && point.date === best.date ? 1 : 0.55}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </Box>
      {goalMinutes && (
        <Typography
          variant="caption"
          sx={{
            color: "text.secondary",
            display: 'block',
            mt: 1
          }}>
          Meta semanal: {formatMinutes(goalMinutes)} · {Math.round((total / goalMinutes) * 100)}% concluída
        </Typography>
      )}
      <ChartDataTable
        caption="Minutos estudados por dia"
        columns={['Dia', 'Aulas', 'Minutos']}
        rows={points.map((point) => [point.fullLabel, point.lessons, point.minutes])}
      />
    </Surface>
  );
}
