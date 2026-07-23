import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import Tooltip from '@mui/material/Tooltip'
import IconButton from '@mui/material/IconButton'
import ButtonBase from '@mui/material/ButtonBase'
import { alpha } from '@mui/material/styles'
import { LuPlay, LuCircleCheck, LuCircleDot, LuNotebookPen, LuPaperclip } from 'react-icons/lu'
import { formatTimecode } from '../../utils/format'

const typeIcons = { exercise: LuNotebookPen, video: LuPlay }

/**
 * Item de aula na lista de conteúdo do curso.
 * Marca visualmente a aula atual e permite alternar o status de concluída.
 */
export function LessonCard({ lesson, index, active = false, completed = false, onSelect, onToggleComplete }) {
  const TypeIcon = typeIcons[lesson.type] ?? LuPlay
  const hasAttachments = (lesson.attachments?.length ?? 0) > 0

  return (
    <Stack
      direction="row"
      spacing={1}
      sx={[{
        alignItems: "center"
      }, (theme) => ({
        borderRadius: `${theme.custom.radii.sm + 2}px`,
        pr: 1,
        bgcolor: active ? theme.custom.primarySoft : 'transparent',
        border: '1px solid',
        borderColor: active ? alpha(theme.palette.primary.main, 0.28) : 'transparent',
        transition: `background-color .2s ease, border-color .2s ease`,
        '&:hover': { bgcolor: active ? theme.custom.primarySoft : alpha(theme.palette.text.primary, 0.04) },
      })]}>
      <Tooltip title={completed ? 'Marcar como não concluída' : 'Marcar como concluída'} placement="left">
        <IconButton
          size="small"
          onClick={(event) => {
            event.stopPropagation()
            onToggleComplete?.(lesson.id)
          }}
          sx={{ ml: 0.75, color: completed ? 'success.main' : 'text.disabled', flexShrink: 0 }}
          aria-label={completed ? 'Marcar aula como não concluída' : 'Marcar aula como concluída'}
        >
          {completed ? <LuCircleCheck size={18} /> : <LuCircleDot size={18} />}
        </IconButton>
      </Tooltip>
      <ButtonBase
        onClick={() => onSelect?.(lesson.id)}
        sx={{
          flex: 1,
          minWidth: 0,
          justifyContent: 'flex-start',
          textAlign: 'left',
          py: 1.25,
          borderRadius: 2,
        }}
      >
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Stack direction="row" spacing={1} sx={{
            alignItems: "center"
          }}>
            <Typography
              variant="body2"
              color={active ? 'primary.main' : completed ? 'text.secondary' : 'text.primary'}
              className="clamp-2"
              sx={{
                fontWeight: active ? 600 : 500
              }}
            >
              {index != null && (
                <Typography
                  component="span"
                  variant="body2"
                  sx={{
                    color: "text.disabled",
                    mr: 0.75
                  }}>
                  {String(index).padStart(2, '0')}
                </Typography>
              )}
              {lesson.title}
            </Typography>
          </Stack>

          <Stack
            direction="row"
            spacing={1.25}
            sx={{
              alignItems: "center",
              mt: 0.5,
              color: 'text.disabled'
            }}>
            <Stack direction="row" spacing={0.5} sx={{
              alignItems: "center"
            }}>
              <TypeIcon size={11} />
              <Typography variant="caption">{formatTimecode(lesson.duration)}</Typography>
            </Stack>

            {lesson.type === 'exercise' && (
              <Typography
                variant="caption"
                sx={{
                  color: "secondary.main",
                  fontWeight: 600
                }}>
                Exercício
              </Typography>
            )}

            {hasAttachments && (
              <Stack direction="row" spacing={0.375} sx={{
                alignItems: "center"
              }}>
                <LuPaperclip size={11} />
                <Typography variant="caption">{lesson.attachments.length}</Typography>
              </Stack>
            )}
          </Stack>
        </Box>
      </ButtonBase>
    </Stack>
  );
}
