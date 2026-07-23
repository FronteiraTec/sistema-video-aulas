import { useCallback, useEffect, useState } from 'react'
import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import IconButton from '@mui/material/IconButton'
import Tooltip from '@mui/material/Tooltip'
import Slider from '@mui/material/Slider'
import Chip from '@mui/material/Chip'
import { alpha } from '@mui/material/styles'
import { AnimatePresence, motion } from 'framer-motion'
import {
  LuPlay,
  LuPause,
  LuSkipBack,
  LuSkipForward,
  LuVolume2,
  LuVolumeX,
  LuCaptions,
  LuSettings2,
  LuMaximize,
  LuRewind,
} from 'react-icons/lu'

import { thumbnailGradients } from '../../styles/tokens'
import { formatTimecode } from '../../utils/format'
import styles from './VideoPlayer.module.css'

const SPEEDS = [1, 1.25, 1.5, 2]

const ControlButton = ({ title, onClick, disabled, children, size = 'small' }) => (
  <Tooltip title={title} placement="top">
    <span>
      <IconButton
        size={size}
        onClick={onClick}
        disabled={disabled}
        aria-label={title}
        sx={{
          color: 'rgba(255,255,255,0.86)',
          '&:hover': { color: '#fff', bgcolor: alpha('#fff', 0.12) },
          '&.Mui-disabled': { color: alpha('#fff', 0.28) },
        }}
      >
        {children}
      </IconButton>
    </span>
  </Tooltip>
)

/**
 * Placeholder de player. Não existe arquivo de vídeo: a reprodução é
 * simulada por um contador, o que mantém a barra de progresso, o tempo
 * decorrido e o encerramento da aula com comportamento realista.
 *
 * Quem renderiza deve passar `key={lesson.id}` para que a troca de aula
 * remonte o player e zere o estado de reprodução.
 */
export function VideoPlayer({ lesson, course, onEnded, onPrevious, onNext, hasPrevious, hasNext }) {
  const duration = lesson?.duration ?? 0
  const [playing, setPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [muted, setMuted] = useState(false)
  const [speed, setSpeed] = useState(1)
  const [captions, setCaptions] = useState(true)

  useEffect(() => {
    if (!playing) return undefined

    const timer = setInterval(() => {
      setCurrentTime((current) => {
        const next = current + speed
        if (next >= duration) {
          setPlaying(false)
          onEnded?.()
          return duration
        }
        return next
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [playing, speed, duration, onEnded])

  const seekBy = useCallback(
    (seconds) => setCurrentTime((current) => Math.min(duration, Math.max(0, current + seconds))),
    [duration],
  )

  const progress = duration ? (currentTime / duration) * 100 : 0
  const [from, to] = thumbnailGradients[(course?.thumbnail ?? 0) % thumbnailGradients.length]

  return (
    <Box
      className={`${styles.stage} ${playing ? styles.playing : ''}`}
      sx={(theme) => ({ borderRadius: { xs: 0, md: `${theme.custom.radii.lg}px` } })}
    >
      <Box className={styles.aura} sx={{ background: from, top: '-10%', left: '8%' }} />
      <Box className={styles.aura} sx={{ background: to, bottom: '-14%', right: '6%' }} />
      {/* Cabeçalho sobre o vídeo */}
      <Box className={styles.topBar}>
        <Stack direction="row" spacing={1.5} sx={{
          alignItems: "center"
        }}>
          <Chip
            label={course?.title ?? 'Curso'}
            size="small"
            sx={{
              bgcolor: alpha('#fff', 0.14),
              color: '#fff',
              fontWeight: 600,
              maxWidth: { xs: 160, sm: 320 },
              backdropFilter: 'blur(6px)',
            }}
          />
          {captions && (
            <Typography variant="caption" sx={{ color: alpha('#fff', 0.6) }}>
              Legendas ativadas
            </Typography>
          )}
        </Stack>
      </Box>
      {/* Botão central */}
      <Box className={styles.center}>
        <Box
          component={motion.button}
          type="button"
          onClick={() => setPlaying((value) => !value)}
          aria-label={playing ? 'Pausar aula' : 'Reproduzir aula'}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.94 }}
          animate={playing ? { opacity: 0.35, scale: 0.9 } : { opacity: 1, scale: 1 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          sx={{
            width: 76,
            height: 76,
            borderRadius: '50%',
            border: `1px solid ${alpha('#fff', 0.25)}`,
            bgcolor: alpha('#fff', 0.12),
            backdropFilter: 'blur(10px)',
            color: '#fff',
            cursor: 'pointer',
            display: 'grid',
            placeItems: 'center',
            boxShadow: `0 12px 40px ${alpha('#000', 0.4)}`,
          }}
        >
          {playing ? <LuPause size={26} /> : <LuPlay size={26} style={{ marginLeft: 4 }} />}
        </Box>

        <AnimatePresence>
          {!playing && (
            <Box component={motion.div} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <Typography variant="h5" sx={{ color: '#fff', maxWidth: 520 }} className="clamp-2">
                {lesson?.title}
              </Typography>
              <Typography variant="caption" sx={{ color: alpha('#fff', 0.55), mt: 0.5, display: 'block' }}>
                Player de demonstração · nenhum vídeo é carregado
              </Typography>
            </Box>
          )}
        </AnimatePresence>
      </Box>
      {/* Controles */}
      <Box className={styles.controls}>
        <Slider
          value={Math.min(progress, 100)}
          onChange={(_, value) => setCurrentTime((value / 100) * duration)}
          aria-label="Progresso da aula"
          sx={{
            py: 1,
            color: '#fff',
            '& .MuiSlider-rail': { bgcolor: alpha('#fff', 0.28), opacity: 1, height: 4 },
            '& .MuiSlider-track': { border: 'none', height: 4 },
            '& .MuiSlider-thumb': {
              width: 12,
              height: 12,
              transition: 'transform .18s ease',
              '&:hover, &.Mui-focusVisible': { boxShadow: `0 0 0 8px ${alpha('#fff', 0.16)}` },
              '&:active': { transform: 'scale(1.25)' },
            },
          }}
        />

        <Stack
          direction="row"
          spacing={0.25}
          sx={{
            alignItems: "center",
            mt: -0.5
          }}>
          <ControlButton title="Aula anterior" onClick={onPrevious} disabled={!hasPrevious}>
            <LuSkipBack size={17} />
          </ControlButton>

          <ControlButton title={playing ? 'Pausar' : 'Reproduzir'} onClick={() => setPlaying((v) => !v)}>
            {playing ? <LuPause size={19} /> : <LuPlay size={19} />}
          </ControlButton>

          <ControlButton title="Próxima aula" onClick={onNext} disabled={!hasNext}>
            <LuSkipForward size={17} />
          </ControlButton>

          <ControlButton title="Voltar 10 segundos" onClick={() => seekBy(-10)}>
            <LuRewind size={17} />
          </ControlButton>

          <ControlButton title={muted ? 'Ativar som' : 'Silenciar'} onClick={() => setMuted((v) => !v)}>
            {muted ? <LuVolumeX size={17} /> : <LuVolume2 size={17} />}
          </ControlButton>

          <Typography
            variant="caption"
            sx={{ color: alpha('#fff', 0.8), ml: 1, fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' }}
          >
            {formatTimecode(currentTime)} / {formatTimecode(duration)}
          </Typography>

          <Box sx={{ flex: 1 }} />

          <Tooltip title="Velocidade de reprodução" placement="top">
            <Chip
              label={`${speed}×`}
              size="small"
              onClick={() => setSpeed(SPEEDS[(SPEEDS.indexOf(speed) + 1) % SPEEDS.length])}
              sx={{
                color: '#fff',
                bgcolor: alpha('#fff', 0.14),
                fontWeight: 600,
                mr: 0.5,
                '&:hover': { bgcolor: alpha('#fff', 0.24) },
              }}
            />
          </Tooltip>

          <ControlButton title={captions ? 'Desativar legendas' : 'Ativar legendas'} onClick={() => setCaptions((v) => !v)}>
            <LuCaptions size={17} style={{ opacity: captions ? 1 : 0.45 }} />
          </ControlButton>

          <ControlButton title="Qualidade">
            <LuSettings2 size={17} />
          </ControlButton>

          <ControlButton title="Tela cheia">
            <LuMaximize size={17} />
          </ControlButton>
        </Stack>
      </Box>
    </Box>
  );
}
