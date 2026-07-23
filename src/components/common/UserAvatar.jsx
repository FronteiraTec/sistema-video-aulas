import Avatar from '@mui/material/Avatar'
import Badge from '@mui/material/Badge'
import Box from '@mui/material/Box'
import { alpha } from '@mui/material/styles'
import { getInitials } from '../../utils/format'

/**
 * Avatar por iniciais. Não usamos imagens externas para o site continuar
 * funcionando offline e sem dependência de CDN.
 */
export function UserAvatar({ user, size = 40, ring = false, sx, ...props }) {
  const color = user?.avatarColor ?? '#6366F1'

  const avatar = (
    <Avatar
      sx={{
        width: size,
        height: size,
        fontSize: size * 0.36,
        color: '#fff',
        bgcolor: color,
        backgroundImage: `linear-gradient(135deg, ${color}, ${alpha(color, 0.72)})`,
        ...(ring && { border: '2px solid', borderColor: 'background.paper', boxShadow: `0 0 0 2px ${alpha(color, 0.35)}` }),
        ...sx,
      }}
      {...props}
    >
      {getInitials(user?.name ?? '?')}
    </Avatar>
  )

  if (user?.role !== 'instructor') return avatar

  return (
    <Badge
      overlap="circular"
      anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      badgeContent={
        <Box
          sx={{
            width: Math.max(10, size * 0.26),
            height: Math.max(10, size * 0.26),
            borderRadius: '50%',
            bgcolor: 'success.main',
            border: '2px solid',
            borderColor: 'background.paper',
          }}
        />
      }
      sx={{ '& .MuiBadge-badge': { padding: 0, minWidth: 0, height: 'auto', bgcolor: 'transparent' } }}
    >
      {avatar}
    </Badge>
  )
}
