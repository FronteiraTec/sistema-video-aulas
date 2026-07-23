import { useState } from 'react'
import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import IconButton from '@mui/material/IconButton'
import Badge from '@mui/material/Badge'
import Popover from '@mui/material/Popover'
import Button from '@mui/material/Button'
import Divider from '@mui/material/Divider'
import ButtonBase from '@mui/material/ButtonBase'
import Tooltip from '@mui/material/Tooltip'
import { alpha } from '@mui/material/styles'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { LuBell, LuBellOff, LuAward, LuBookOpen, LuFlame, LuMessageSquare, LuReply } from 'react-icons/lu'

import { UserAvatar } from '../common/UserAvatar'
import { EmptyState } from '../common/states/EmptyState'
import { useUser } from '../../contexts/UserContext'
import { formatRelativeTime } from '../../utils/format'
import { stagger, fadeUp } from '../../utils/motion'

const typeIcons = {
  reply: LuReply,
  forum: LuMessageSquare,
  course: LuBookOpen,
  certificate: LuAward,
  streak: LuFlame,
}

/** Central de notificações do topo. */
export function NotificationMenu() {
  const navigate = useNavigate()
  const { notifications, unreadCount, markAsRead, markAllAsRead } = useUser()
  const [anchorEl, setAnchorEl] = useState(null)

  const open = (event) => setAnchorEl(event.currentTarget)
  const close = () => setAnchorEl(null)

  const handleClick = (notification) => {
    markAsRead(notification.id)
    close()
    navigate(notification.link)
  }

  return (
    <>
      <Tooltip title="Notificações">
        <IconButton onClick={open} sx={{ color: 'text.secondary' }} aria-label={`Notificações (${unreadCount} não lidas)`}>
          <Badge
            badgeContent={unreadCount}
            color="error"
            sx={{ '& .MuiBadge-badge': { fontSize: '0.625rem', height: 16, minWidth: 16 } }}
          >
            <LuBell size={19} />
          </Badge>
        </IconButton>
      </Tooltip>
      <Popover
        open={Boolean(anchorEl)}
        anchorEl={anchorEl}
        onClose={close}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        slotProps={{
          paper: {
            sx: (theme) => ({
              mt: 1,
              width: { xs: 320, sm: 380 },
              borderRadius: `${theme.custom.radii.lg}px`,
              border: '1px solid',
              borderColor: 'divider',
              boxShadow: theme.custom.elevation.overlay,
            }),
          },
        }}
      >
        <Stack
          direction="row"
          sx={{
            alignItems: "center",
            justifyContent: "space-between",
            px: 2.5,
            py: 2
          }}>
          <Typography variant="h6">Notificações</Typography>
          {unreadCount > 0 && (
            <Button size="small" onClick={markAllAsRead} sx={{ minWidth: 0 }}>
              Marcar todas como lidas
            </Button>
          )}
        </Stack>

        <Divider />

        {notifications.length === 0 ? (
          <EmptyState compact icon={LuBellOff} title="Tudo em dia" description="Você não tem notificações novas." />
        ) : (
          <Stack
            component={motion.div}
            variants={stagger(0.04)}
            initial="hidden"
            animate="visible"
            sx={{ maxHeight: 420, overflowY: 'auto', p: 0.75 }}
          >
            {notifications.map((notification) => {
              const Icon = typeIcons[notification.type] ?? LuBell

              return (
                <ButtonBase
                  key={notification.id}
                  component={motion.button}
                  variants={fadeUp}
                  onClick={() => handleClick(notification)}
                  sx={(theme) => ({
                    gap: 1.5,
                    p: 1.5,
                    borderRadius: `${theme.custom.radii.md}px`,
                    alignItems: 'flex-start',
                    textAlign: 'left',
                    transition: 'background-color .18s ease',
                    '&:hover': { bgcolor: alpha(theme.palette.text.primary, 0.04) },
                  })}
                >
                  {notification.user ? (
                    <UserAvatar user={notification.user} size={34} sx={{ flexShrink: 0 }} />
                  ) : (
                    <Box
                      sx={(theme) => ({
                        width: 34,
                        height: 34,
                        borderRadius: '50%',
                        flexShrink: 0,
                        display: 'grid',
                        placeItems: 'center',
                        color: 'primary.main',
                        bgcolor: alpha(theme.palette.primary.main, 0.12),
                      })}
                    >
                      <Icon size={16} />
                    </Box>
                  )}
                  <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Typography variant="body2" className="clamp-1" sx={{
                      fontWeight: notification.read ? 500 : 700
                    }}>
                      {notification.title}
                    </Typography>
                    <Typography
                      variant="caption"
                      className="clamp-2"
                      sx={{
                        color: "text.secondary",
                        display: 'block',
                        mt: 0.25
                      }}>
                      {notification.body}
                    </Typography>
                    <Typography
                      variant="caption"
                      sx={{
                        color: "text.disabled",
                        display: 'block',
                        mt: 0.5
                      }}>
                      {formatRelativeTime(notification.at)}
                    </Typography>
                  </Box>
                  {!notification.read && (
                    <Box sx={{ width: 7, height: 7, borderRadius: '50%', bgcolor: 'primary.main', mt: 1, flexShrink: 0 }} />
                  )}
                </ButtonBase>
              );
            })}
          </Stack>
        )}
      </Popover>
    </>
  );
}
