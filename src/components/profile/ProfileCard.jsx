import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import Divider from '@mui/material/Divider'
import { alpha } from '@mui/material/styles'
import { motion } from 'framer-motion'
import { LuMapPin, LuCalendar, LuGlobe, LuGithub, LuSquarePen } from 'react-icons/lu'

import { Surface } from '../common/Surface'
import { UserAvatar } from '../common/UserAvatar'
import { fadeUp } from '../../utils/motion'
import { formatDate } from '../../utils/format'

/** Cabeçalho do perfil: capa, avatar, bio e métricas resumidas. */
export function ProfileCard({ user, highlights = [] }) {
  return (
    <Surface component={motion.section} variants={fadeUp} padding={0} sx={{ overflow: 'hidden' }}>
      {/* Capa */}
      <Box
        sx={{
          height: { xs: 108, sm: 140 },
          position: 'relative',
          backgroundImage: `linear-gradient(120deg, ${user.avatarColor}, #A855F7)`,
        }}
      >
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            backgroundImage: 'radial-gradient(rgba(255,255,255,0.2) 1px, transparent 1px)',
            backgroundSize: '16px 16px',
            opacity: 0.6,
          }}
        />
      </Box>
      <Box sx={{ px: { xs: 2.5, sm: 4 }, pb: 4 }}>
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={2.5}
          sx={{
            alignItems: { xs: 'flex-start', sm: 'flex-end' },
            mt: { xs: -5, sm: -6 }
          }}>
          <Box sx={{ borderRadius: '50%', border: '4px solid', borderColor: 'background.paper' }}>
            <UserAvatar user={user} size={92} />
          </Box>

          <Box sx={{ flex: 1, minWidth: 0, pb: 0.5 }}>
            <Typography variant="h3">{user.name}</Typography>
            <Typography variant="body2" sx={{
              color: "text.secondary"
            }}>
              {user.title} · @{user.handle}
            </Typography>
          </Box>

          <Button variant="outlined" color="inherit" size="small" startIcon={<LuSquarePen size={14} />} sx={{ flexShrink: 0 }}>
            Editar perfil
          </Button>
        </Stack>

        <Typography
          variant="body1"
          sx={{
            color: "text.secondary",
            mt: 3,
            maxWidth: 680
          }}>
          {user.bio}
        </Typography>

        <Stack
          direction="row"
          spacing={2.5}
          useFlexGap
          sx={{
            flexWrap: "wrap",
            mt: 2.5
          }}>
          {[
            user.location && { icon: LuMapPin, label: user.location },
            user.joinedAt && {
              icon: LuCalendar,
              label: `Estuda aqui desde ${formatDate(user.joinedAt, { month: 'long', year: 'numeric' })}`,
            },
            user.links?.site && { icon: LuGlobe, label: user.links.site },
            user.links?.github && { icon: LuGithub, label: user.links.github },
          ]
            .filter(Boolean)
            .map(({ icon: Icon, label }) => (
              <Stack
                key={label}
                direction="row"
                spacing={0.75}
                sx={{
                  alignItems: "center",
                  color: 'text.secondary'
                }}>
                <Icon size={14} />
                <Typography variant="caption" sx={{
                  fontWeight: 500
                }}>
                  {label}
                </Typography>
              </Stack>
            ))}
        </Stack>

        {highlights.length > 0 && (
          <>
            <Divider sx={{ my: 3 }} />

            <Box
              sx={{
                display: 'grid',
                gap: 2,
                gridTemplateColumns: { xs: 'repeat(2, 1fr)', md: `repeat(${highlights.length}, 1fr)` },
              }}
            >
              {highlights.map((item) => (
                <Box key={item.label}>
                  <Stack direction="row" spacing={1} sx={{
                    alignItems: "center"
                  }}>
                    {item.icon && (
                      <Box
                        sx={{
                          width: 28,
                          height: 28,
                          borderRadius: 1.5,
                          display: 'grid',
                          placeItems: 'center',
                          color: item.color ?? 'primary.main',
                          bgcolor: alpha(item.color ?? '#5B5BD6', 0.12),
                        }}
                      >
                        <item.icon size={14} />
                      </Box>
                    )}
                    <Typography variant="h4">{item.value}</Typography>
                  </Stack>
                  <Typography
                    variant="caption"
                    sx={{
                      color: "text.secondary",
                      display: 'block',
                      mt: 0.75
                    }}>
                    {item.label}
                  </Typography>
                </Box>
              ))}
            </Box>
          </>
        )}
      </Box>
    </Surface>
  );
}
