import Stack from '@mui/material/Stack'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import { motion } from 'framer-motion'
import { LuStar, LuUsers, LuBookOpen } from 'react-icons/lu'

import { Surface } from '../common/Surface'
import { UserAvatar } from '../common/UserAvatar'
import { MetaRow } from '../common/MetaRow'
import { fadeUp } from '../../utils/motion'
import { formatCompact, formatDecimal } from '../../utils/format'

/** Perfil resumido do instrutor, exibido na página do curso. */
export function InstructorCard({ instructor, compact = false }) {
  if (!instructor) return null

  return (
    <Surface component={motion.div} variants={fadeUp}>
      <Stack direction="row" spacing={2} sx={{
        alignItems: "flex-start"
      }}>
        <UserAvatar user={instructor} size={compact ? 48 : 56} />

        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Typography variant="h5">{instructor.name}</Typography>
          <Typography variant="body2" sx={{
            color: "text.secondary"
          }}>
            {instructor.title}
          </Typography>

          <MetaRow
            sx={{ mt: 1.25 }}
            items={[
              instructor.rating && { icon: LuStar, label: formatDecimal(instructor.rating), color: 'warning.main' },
              instructor.students && { icon: LuUsers, label: `${formatCompact(instructor.students)} alunos` },
              instructor.coursesCount && { icon: LuBookOpen, label: `${instructor.coursesCount} cursos` },
            ]}
          />
        </Box>
      </Stack>
      {!compact && instructor.bio && (
        <Typography
          variant="body2"
          sx={{
            color: "text.secondary",
            mt: 2
          }}>
          {instructor.bio}
        </Typography>
      )}
      {!compact && (
        <Button variant="outlined" size="small" fullWidth sx={{ mt: 2.5 }}>
          Ver perfil do instrutor
        </Button>
      )}
    </Surface>
  );
}
