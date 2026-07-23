import { useEffect, useRef, useState } from 'react'
import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import InputBase from '@mui/material/InputBase'
import Paper from '@mui/material/Paper'
import Popper from '@mui/material/Popper'
import ClickAwayListener from '@mui/material/ClickAwayListener'
import CircularProgress from '@mui/material/CircularProgress'
import IconButton from '@mui/material/IconButton'
import ButtonBase from '@mui/material/ButtonBase'
import { alpha } from '@mui/material/styles'
import { AnimatePresence, motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { LuSearch, LuX, LuCornerDownRight } from 'react-icons/lu'

import { useInstantSearch } from '../../hooks/useInstantSearch'

const typeLabels = {
  curso: { label: 'Curso', color: '#6366F1' },
  módulo: { label: 'Módulo', color: '#0EA5E9' },
  aula: { label: 'Aula', color: '#10B981' },
  fórum: { label: 'Fórum', color: '#EC4899' },
}

/**
 * Busca instantânea sobre cursos, módulos, aulas e tópicos.
 * Navegação por teclado: ↑ ↓ para percorrer, Enter para abrir, Esc para fechar.
 */
export function SearchBar({ fullWidth = false, placeholder = 'Buscar cursos, aulas, tópicos…' }) {
  const navigate = useNavigate()
  const inputRef = useRef(null)

  const [anchorEl, setAnchorEl] = useState(null)
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const [highlighted, setHighlighted] = useState(0)

  const { results, loading, isActive, isEmpty } = useInstantSearch(query)

  // A lista encolhe entre buscas; mantemos o índice sempre dentro do intervalo.
  const activeIndex = results.length ? Math.min(highlighted, results.length - 1) : 0

  // Atalho global: "/" foca a busca.
  useEffect(() => {
    const onKeyDown = (event) => {
      const tag = document.activeElement?.tagName
      const isTyping = tag === 'INPUT' || tag === 'TEXTAREA'
      if (event.key === '/' && !isTyping) {
        event.preventDefault()
        inputRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const close = () => setOpen(false)

  const go = (result) => {
    if (!result) return
    navigate(result.to)
    setQuery('')
    close()
  }

  const handleKeyDown = (event) => {
    if (event.key === 'Escape') {
      close()
      inputRef.current?.blur()
      return
    }
    if (!results.length) return

    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setHighlighted((activeIndex + 1) % results.length)
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      setHighlighted((activeIndex - 1 + results.length) % results.length)
    } else if (event.key === 'Enter') {
      event.preventDefault()
      go(results[activeIndex])
    }
  }

  const showPanel = open && isActive

  return (
    <ClickAwayListener onClickAway={close}>
      <Box sx={{ position: 'relative', width: fullWidth ? '100%' : { xs: '100%', md: 420 } }}>
        <Paper
          ref={setAnchorEl}
          sx={(theme) => ({
            display: 'flex',
            alignItems: 'center',
            gap: 1.25,
            px: 1.75,
            height: 42,
            borderRadius: `${theme.custom.radii.sm + 2}px`,
            border: '1px solid',
            borderColor: showPanel ? 'primary.main' : 'divider',
            bgcolor: theme.custom.surface,
            transition: 'border-color .2s ease, box-shadow .2s ease',
            ...(showPanel && { boxShadow: `0 0 0 3px ${alpha(theme.palette.primary.main, 0.14)}` }),
            '&:hover': { borderColor: showPanel ? 'primary.main' : theme.custom.borderStrong },
          })}
        >
          <LuSearch size={16} style={{ flexShrink: 0, opacity: 0.55 }} />

          <InputBase
            inputRef={inputRef}
            value={query}
            placeholder={placeholder}
            onChange={(event) => {
              setQuery(event.target.value)
              setHighlighted(0)
              setOpen(true)
            }}
            onFocus={() => setOpen(true)}
            onKeyDown={handleKeyDown}
            sx={{ flex: 1, fontSize: '0.875rem' }}
            slotProps={{ input: { 'aria-label': 'Buscar na plataforma' } }}
          />

          {loading && <CircularProgress size={14} thickness={5} sx={{ color: 'text.disabled' }} />}

          {query ? (
            <IconButton size="small" onClick={() => setQuery('')} aria-label="Limpar busca" sx={{ mr: -0.75 }}>
              <LuX size={14} />
            </IconButton>
          ) : (
            <Box
              sx={{
                display: { xs: 'none', md: 'grid' },
                placeItems: 'center',
                width: 20,
                height: 20,
                borderRadius: 1,
                border: '1px solid',
                borderColor: 'divider',
                fontSize: '0.6875rem',
                color: 'text.disabled',
                flexShrink: 0,
              }}
            >
              /
            </Box>
          )}
        </Paper>

        <Popper
          open={showPanel}
          anchorEl={anchorEl}
          placement="bottom-start"
          style={{ zIndex: 1300, width: anchorEl?.offsetWidth }}
          modifiers={[{ name: 'offset', options: { offset: [0, 8] } }]}
        >
          <AnimatePresence>
            <Paper
              component={motion.div}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              sx={(theme) => ({
                p: 0.75,
                borderRadius: `${theme.custom.radii.md}px`,
                border: '1px solid',
                borderColor: 'divider',
                boxShadow: theme.custom.elevation.overlay,
                maxHeight: 420,
                overflowY: 'auto',
              })}
            >
              {isEmpty ? (
                <Stack
                  spacing={0.75}
                  sx={{
                    alignItems: "center",
                    py: 4,
                    px: 2,
                    textAlign: 'center'
                  }}>
                  <Typography variant="subtitle2" sx={{
                    color: "text.primary"
                  }}>
                    Nenhum resultado para “{query}”
                  </Typography>
                  <Typography variant="caption" sx={{
                    color: "text.secondary"
                  }}>
                    Tente outro termo ou navegue pelas categorias.
                  </Typography>
                </Stack>
              ) : (
                results.map((result, index) => {
                  const meta = typeLabels[result.type] ?? typeLabels.curso

                  return (
                    <ButtonBase
                      key={`${result.type}-${result.id}`}
                      onClick={() => go(result)}
                      onMouseEnter={() => setHighlighted(index)}
                      sx={(theme) => ({
                        width: '100%',
                        gap: 1.5,
                        px: 1.25,
                        py: 1.25,
                        borderRadius: `${theme.custom.radii.sm}px`,
                        justifyContent: 'flex-start',
                        textAlign: 'left',
                        bgcolor: index === activeIndex ? alpha(theme.palette.primary.main, 0.08) : 'transparent',
                      })}
                    >
                      <Box
                        sx={{
                          width: 3,
                          height: 30,
                          borderRadius: 999,
                          flexShrink: 0,
                          bgcolor: result.accent ?? meta.color,
                        }}
                      />
                      <Box sx={{ flex: 1, minWidth: 0 }}>
                        <Typography variant="body2" noWrap sx={{
                          fontWeight: 600
                        }}>
                          {result.title}
                        </Typography>
                        <Typography
                          variant="caption"
                          noWrap
                          sx={{
                            color: "text.secondary",
                            display: 'block'
                          }}>
                          {result.subtitle}
                        </Typography>
                      </Box>
                      <Typography
                        variant="caption"
                        sx={{ color: meta.color, fontWeight: 700, textTransform: 'capitalize', flexShrink: 0 }}
                      >
                        {result.type}
                      </Typography>
                      {index === activeIndex && (
                        <LuCornerDownRight size={13} style={{ opacity: 0.5, flexShrink: 0 }} />
                      )}
                    </ButtonBase>
                  );
                })
              )}
            </Paper>
          </AnimatePresence>
        </Popper>
      </Box>
    </ClickAwayListener>
  );
}
