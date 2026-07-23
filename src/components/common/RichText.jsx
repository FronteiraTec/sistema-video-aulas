import { Fragment } from 'react'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import { alpha } from '@mui/material/styles'

/**
 * Renderizador de texto simples usado nos posts do fórum.
 * Suporta apenas o essencial — parágrafos, listas, **negrito** e `código` —
 * o suficiente para o conteúdo mockado sem trazer uma dependência de Markdown.
 */

const INLINE = /(\*\*[^*]+\*\*|`[^`]+`)/g

function renderInline(text) {
  return text.split(INLINE).map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <Box component="strong" key={index} sx={{ fontWeight: 700, color: 'text.primary' }}>
          {part.slice(2, -2)}
        </Box>
      )
    }

    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <Box
          component="code"
          key={index}
          sx={(theme) => ({
            px: 0.75,
            py: 0.25,
            mx: 0.25,
            borderRadius: 1,
            fontSize: '0.85em',
            fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
            bgcolor: alpha(theme.palette.text.secondary, 0.12),
          })}
        >
          {part.slice(1, -1)}
        </Box>
      )
    }

    return <Fragment key={index}>{part}</Fragment>
  })
}

const isListItem = (line) => /^\s*([-*]|\d+\.)\s+/.test(line)
const stripMarker = (line) => line.replace(/^\s*([-*]|\d+\.)\s+/, '')

export function RichText({ children, variant = 'body1', color = 'text.secondary', sx }) {
  const blocks = String(children ?? '')
    .split(/\n{2,}/)
    .map((block) => block.trim())
    .filter(Boolean)

  return (
    <Box sx={{ '& > * + *': { mt: 2 }, ...sx }}>
      {blocks.map((block, index) => {
        const lines = block.split('\n')

        if (lines.every(isListItem)) {
          const ordered = /^\s*\d+\./.test(lines[0])
          return (
            <Box
              key={index}
              component={ordered ? 'ol' : 'ul'}
              sx={{ pl: 2.5, m: 0, '& li': { mb: 0.75 }, '& li::marker': { color: 'text.disabled' } }}
            >
              {lines.map((line, lineIndex) => (
                <Typography key={lineIndex} component="li" variant={variant} color={color}>
                  {renderInline(stripMarker(line))}
                </Typography>
              ))}
            </Box>
          )
        }

        return (
          <Typography key={index} variant={variant} color={color} sx={{ whiteSpace: 'pre-line' }}>
            {renderInline(block)}
          </Typography>
        )
      })}
    </Box>
  );
}
