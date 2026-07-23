import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'

/**
 * Tooltip padrão. O texto usa tokens de texto; a cor da série aparece apenas
 * no marcador ao lado, nunca no rótulo.
 */
export function ChartTooltip({ active, payload, label, formatValue, seriesLabel }) {
  if (!active || !payload?.length) return null
  const point = payload[0]

  return (
    <Box
      sx={(theme) => ({
        px: 1.5,
        py: 1.25,
        minWidth: 140,
        borderRadius: `${theme.custom.radii.sm}px`,
        border: '1px solid',
        borderColor: 'divider',
        bgcolor: 'background.paper',
        boxShadow: theme.custom.elevation.overlay,
      })}
    >
      <Typography
        variant="caption"
        sx={{
          color: "text.secondary",
          display: 'block',
          mb: 0.5
        }}>
        {point.payload?.fullLabel ?? label}
      </Typography>
      <Stack direction="row" spacing={1} sx={{
        alignItems: "center"
      }}>
        <Box sx={{ width: 8, height: 8, borderRadius: '2px', bgcolor: point.color, flexShrink: 0 }} />
        <Typography
          variant="body2"
          sx={{
            fontWeight: 700,
            color: "text.primary"
          }}>
          {formatValue ? formatValue(point.value, point.payload) : point.value}
        </Typography>
        {seriesLabel && (
          <Typography variant="caption" sx={{
            color: "text.secondary"
          }}>
            {seriesLabel}
          </Typography>
        )}
      </Stack>
    </Box>
  );
}

/**
 * Tabela equivalente ao gráfico, recolhida por padrão.
 * Garante que o dado continue acessível sem depender da leitura visual.
 */
export function ChartDataTable({ caption, columns, rows }) {
  return (
    <Box
      component="details"
      sx={{
        mt: 2,
        '& summary': {
          cursor: 'pointer',
          fontSize: '0.75rem',
          color: 'text.secondary',
          listStyle: 'none',
          '&::-webkit-details-marker': { display: 'none' },
          '&:hover': { color: 'text.primary' },
        },
      }}
    >
      <Box component="summary">Ver dados em tabela</Box>

      <Box
        component="table"
        sx={{
          width: '100%',
          mt: 1.5,
          borderCollapse: 'collapse',
          fontSize: '0.8125rem',
          '& th, & td': {
            textAlign: 'left',
            py: 0.75,
            px: 1,
            borderBottom: '1px solid',
            borderColor: 'divider',
          },
          '& th': { color: 'text.secondary', fontWeight: 600 },
          '& td': { color: 'text.primary' },
          '& td:last-of-type, & th:last-of-type': { textAlign: 'right' },
        }}
      >
        <caption
          style={{
            captionSide: 'top',
            textAlign: 'left',
            paddingBottom: 8,
            opacity: 0.7,
            fontSize: '0.75rem',
          }}
        >
          {caption}
        </caption>
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column} scope="col">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index}>
              {row.map((cell, cellIndex) => (
                <td key={cellIndex}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </Box>
    </Box>
  )
}
