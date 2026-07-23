import { useState } from 'react'
import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Button from '@mui/material/Button'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import { AnimatePresence, motion } from 'framer-motion'

import { UserAvatar } from '../common/UserAvatar'
import { useUser } from '../../contexts/UserContext'

const MAX_LENGTH = 1200

/**
 * Campo de novo comentário/resposta. Expande as ações apenas quando há foco
 * ou texto, para não pesar visualmente uma lista longa de respostas.
 */
export function CommentForm({
  onSubmit,
  onCancel,
  placeholder = 'Compartilhe sua dúvida ou o que você aprendeu nesta aula…',
  submitLabel = 'Comentar',
  autoFocus = false,
  compact = false,
}) {
  const { user } = useUser()
  const [value, setValue] = useState('')
  const [focused, setFocused] = useState(autoFocus)

  const trimmed = value.trim()
  const isExpanded = focused || trimmed.length > 0

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!trimmed) return
    onSubmit?.(trimmed)
    setValue('')
    setFocused(false)
  }

  return (
    <Stack component="form" onSubmit={handleSubmit} direction="row" spacing={1.75} sx={{
      alignItems: "flex-start"
    }}>
      <UserAvatar user={user} size={compact ? 32 : 38} sx={{ mt: 0.5, flexShrink: 0 }} />
      <Box sx={{ flex: 1, minWidth: 0 }}>
        <TextField
          fullWidth
          multiline
          minRows={isExpanded ? 3 : 1}
          maxRows={10}
          size={compact ? 'small' : 'medium'}
          value={value}
          autoFocus={autoFocus}
          placeholder={placeholder}
          slotProps={{ htmlInput: { maxLength: MAX_LENGTH } }}
          onChange={(event) => setValue(event.target.value)}
          onFocus={() => setFocused(true)}
        />

        <AnimatePresence>
          {isExpanded && (
            <Stack
              component={motion.div}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              direction="row"
              spacing={1.5}
              sx={{
                alignItems: "center",
                overflow: 'hidden',
                pt: 1.5
              }}>
              <Typography
                variant="caption"
                sx={{
                  color: "text.disabled",
                  flex: 1
                }}>
                {trimmed.length}/{MAX_LENGTH}
              </Typography>

              <Button
                size="small"
                color="inherit"
                onClick={() => {
                  setValue('')
                  setFocused(false)
                  onCancel?.()
                }}
              >
                Cancelar
              </Button>

              <Button type="submit" size="small" variant="contained" disabled={!trimmed}>
                {submitLabel}
              </Button>
            </Stack>
          )}
        </AnimatePresence>
      </Box>
    </Stack>
  );
}
