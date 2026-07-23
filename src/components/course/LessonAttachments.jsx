import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import IconButton from '@mui/material/IconButton'
import Tooltip from '@mui/material/Tooltip'
import { alpha } from '@mui/material/styles'
import { motion } from 'framer-motion'
import { LuDownload, LuPaperclip } from 'react-icons/lu'

import { EmptyState } from '../common/states/EmptyState'
import { getAttachmentType } from '../../utils/icons'
import { stagger, fadeUp } from '../../utils/motion'

/** Lista de materiais da aula. Os arquivos são fictícios — nada é baixado. */
export function LessonAttachments({ attachments = [] }) {
  if (!attachments.length) {
    return (
      <EmptyState
        compact
        icon={LuPaperclip}
        title="Sem materiais nesta aula"
        description="Quando houver arquivos de apoio, eles aparecem aqui para download."
      />
    )
  }

  return (
    <Stack component={motion.ul} variants={stagger(0.05)} initial="hidden" animate="visible" spacing={1} sx={{ listStyle: 'none', p: 0, m: 0 }}>
      {attachments.map((attachment) => {
        const { icon: Icon, label, color } = getAttachmentType(attachment.type)

        return (
          <Stack
            key={attachment.name}
            component={motion.li}
            variants={fadeUp}
            direction="row"
            spacing={1.75}
            sx={[{
              alignItems: "center"
            }, (theme) => ({
              p: 1.5,
              borderRadius: `${theme.custom.radii.md}px`,
              border: '1px solid',
              borderColor: 'divider',
              transition: 'border-color .2s ease, background-color .2s ease',
              '&:hover': { borderColor: theme.custom.borderStrong, bgcolor: theme.custom.surface },
            })]}>
            <Box
              sx={{
                width: 38,
                height: 38,
                borderRadius: 2,
                flexShrink: 0,
                display: 'grid',
                placeItems: 'center',
                color,
                bgcolor: alpha(color, 0.12),
              }}
            >
              <Icon size={17} />
            </Box>
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Typography variant="body2" noWrap sx={{
                fontWeight: 600
              }}>
                {attachment.name}
              </Typography>
              <Typography variant="caption" sx={{
                color: "text.secondary"
              }}>
                {label} · {attachment.size}
              </Typography>
            </Box>
            <Tooltip title="Baixar material">
              <IconButton size="small" sx={{ color: 'text.secondary' }} aria-label={`Baixar ${attachment.name}`}>
                <LuDownload size={16} />
              </IconButton>
            </Tooltip>
          </Stack>
        );
      })}
    </Stack>
  );
}
