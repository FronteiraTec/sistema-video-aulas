import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import Divider from '@mui/material/Divider'
import { alpha } from '@mui/material/styles'
import { motion } from 'framer-motion'
import { LuAward, LuDownload, LuClock } from 'react-icons/lu'

import { Surface } from '../common/Surface'
import { fadeUp } from '../../utils/motion'
import { formatDate } from '../../utils/format'

/** Certificado emitido ao concluir um curso. */
export function CertificateCard({ certificate }) {
  return (
    <Surface component={motion.article} variants={fadeUp} padding={0} sx={{ overflow: 'hidden' }}>
      <Box
        sx={(theme) => ({
          position: 'relative',
          px: 3,
          py: 2.5,
          borderBottom: '1px solid',
          borderColor: 'divider',
          bgcolor: alpha(theme.palette.secondary.main, 0.07),
        })}
      >
        <Stack direction="row" spacing={1.75} sx={{
          alignItems: "center"
        }}>
          <Box
            sx={(theme) => ({
              width: 42,
              height: 42,
              borderRadius: 2.5,
              flexShrink: 0,
              display: 'grid',
              placeItems: 'center',
              color: 'secondary.main',
              bgcolor: alpha(theme.palette.secondary.main, 0.16),
            })}
          >
            <LuAward size={20} />
          </Box>

          <Box sx={{ minWidth: 0 }}>
            <Typography
              variant="overline"
              sx={{
                color: "secondary.main",
                display: 'block'
              }}>
              Certificado de conclusão
            </Typography>
            <Typography variant="h5" className="clamp-1">
              {certificate.courseTitle}
            </Typography>
          </Box>
        </Stack>
      </Box>
      <Box sx={{ p: 3 }}>
        <Stack direction="row" spacing={4}>
          <Box>
            <Typography
              variant="caption"
              sx={{
                color: "text.disabled",
                display: 'block'
              }}>
              Instrutor
            </Typography>
            <Typography variant="body2" sx={{
              fontWeight: 600
            }}>
              {certificate.instructor}
            </Typography>
          </Box>

          <Box>
            <Typography
              variant="caption"
              sx={{
                color: "text.disabled",
                display: 'block'
              }}>
              Emitido em
            </Typography>
            <Typography variant="body2" sx={{
              fontWeight: 600
            }}>
              {formatDate(certificate.issuedAt)}
            </Typography>
          </Box>

          <Box>
            <Typography
              variant="caption"
              sx={{
                color: "text.disabled",
                display: 'block'
              }}>
              Carga horária
            </Typography>
            <Stack direction="row" spacing={0.5} sx={{
              alignItems: "center"
            }}>
              <LuClock size={12} style={{ opacity: 0.6 }} />
              <Typography variant="body2" sx={{
                fontWeight: 600
              }}>
                {certificate.hours}h
              </Typography>
            </Stack>
          </Box>
        </Stack>

        <Divider sx={{ my: 2.5 }} />

        <Stack
          direction="row"
          spacing={2}
          sx={{
            justifyContent: "space-between",
            alignItems: "center"
          }}>
          <Box sx={{ minWidth: 0 }}>
            <Typography
              variant="caption"
              sx={{
                color: "text.disabled",
                display: 'block'
              }}>
              Código de verificação
            </Typography>
            <Typography
              variant="caption"
              sx={{ fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace', letterSpacing: '0.02em' }}
            >
              {certificate.code}
            </Typography>
          </Box>

          <Button size="small" variant="outlined" color="inherit" startIcon={<LuDownload size={14} />} sx={{ flexShrink: 0 }}>
            Baixar PDF
          </Button>
        </Stack>
      </Box>
    </Surface>
  );
}
