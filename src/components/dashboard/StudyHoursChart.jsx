import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { motion } from 'framer-motion'
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { LuTrendingUp } from 'react-icons/lu'

import { Surface } from '../common/Surface'
import { ChartTooltip, ChartDataTable } from './chartTheme'
import { useChartTheme } from './chartTokens'
import { fadeUp } from '../../utils/motion'
import { formatDecimal } from '../../utils/format'

/** Horas estudadas por mês. Série única, linha de 2px e preenchimento em ~10%. */
export function StudyHoursChart({ data = [] }) {
  const chart = useChartTheme()

  const total = data.reduce((sum, item) => sum + item.hours, 0)
  const first = data[0]?.hours ?? 0
  const last = data[data.length - 1]?.hours ?? 0
  const variation = first ? Math.round(((last - first) / first) * 100) : 0

  return (
    <Surface component={motion.div} variants={fadeUp}>
      <Stack
        direction="row"
        sx={{
          justifyContent: "space-between",
          alignItems: "flex-start"
        }}>
        <Box>
          <Typography variant="h5">Horas estudadas</Typography>
          <Typography
            variant="body2"
            sx={{
              color: "text.secondary",
              mt: 0.5
            }}>
            {formatDecimal(total)} horas nos últimos {data.length} meses
          </Typography>
        </Box>

        <Stack
          direction="row"
          spacing={0.5}
          sx={{
            alignItems: "center",
            color: variation >= 0 ? 'success.main' : 'error.main',
            flexShrink: 0
          }}>
          <LuTrendingUp size={14} style={{ transform: variation >= 0 ? 'none' : 'scaleY(-1)' }} />
          <Typography variant="caption" sx={{
            fontWeight: 700
          }}>
            {variation >= 0 ? '+' : ''}
            {variation}%
          </Typography>
        </Stack>
      </Stack>
      <Box sx={{ height: 220, mt: 2.5, mx: -1 }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 16, right: 8, bottom: 0, left: -18 }}>
            <defs>
              <linearGradient id="gradiente-horas" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={chart.series} stopOpacity={0.18} />
                <stop offset="100%" stopColor={chart.series} stopOpacity={0.02} />
              </linearGradient>
            </defs>

            <CartesianGrid stroke={chart.grid} strokeWidth={1} vertical={false} />

            <XAxis dataKey="month" {...chart.axis} />
            <YAxis {...chart.axis} width={44} tickFormatter={(value) => `${value}h`} />

            <Tooltip
              cursor={{ stroke: chart.grid, strokeWidth: 1 }}
              content={<ChartTooltip formatValue={(value) => `${formatDecimal(value)} h`} seriesLabel="no mês" />}
            />

            <Area
              type="monotone"
              dataKey="hours"
              stroke={chart.series}
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="url(#gradiente-horas)"
              activeDot={{ r: 5, strokeWidth: 2, stroke: chart.surface }}
              dot={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </Box>
      <ChartDataTable
        caption="Horas estudadas por mês"
        columns={['Mês', 'Horas']}
        rows={data.map((item) => [item.month, formatDecimal(item.hours)])}
      />
    </Surface>
  );
}
