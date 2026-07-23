import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import IconButton from '@mui/material/IconButton'
import Tooltip from '@mui/material/Tooltip'
import Menu from '@mui/material/Menu'
import MenuItem from '@mui/material/MenuItem'
import ListItemIcon from '@mui/material/ListItemIcon'
import Divider from '@mui/material/Divider'
import Typography from '@mui/material/Typography'
import ButtonBase from '@mui/material/ButtonBase'
import { alpha } from '@mui/material/styles'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { LuMenu, LuSun, LuMoon, LuCircleUser, LuSettings, LuLogOut, LuGraduationCap } from 'react-icons/lu'

import { SearchBar } from './SearchBar'
import { NotificationMenu } from './NotificationMenu'
import { UserAvatar } from '../common/UserAvatar'
import { useUser } from '../../contexts/UserContext'
import { useColorMode } from '../../contexts/ColorModeContext'
import { layout } from '../../styles/tokens'

/** Menu do avatar no canto superior direito. */
function UserMenu() {
  const navigate = useNavigate()
  const { user } = useUser()
  const [anchorEl, setAnchorEl] = useState(null)

  const items = [
    { label: 'Meu perfil', icon: LuCircleUser, to: '/perfil' },
    { label: 'Meu aprendizado', icon: LuGraduationCap, to: '/meu-aprendizado' },
    { label: 'Configurações', icon: LuSettings, to: '/configuracoes' },
  ]

  return (
    <>
      <ButtonBase
        onClick={(event) => setAnchorEl(event.currentTarget)}
        sx={{ borderRadius: '50%', ml: 0.5 }}
        aria-label="Abrir menu da conta"
      >
        <UserAvatar user={user} size={34} />
      </ButtonBase>
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={() => setAnchorEl(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        slotProps={{ paper: { sx: { width: 232 } } }}
      >
        <Box sx={{ px: 1.5, py: 1.25 }}>
          <Typography variant="subtitle2" noWrap sx={{
            color: "text.primary"
          }}>
            {user.name}
          </Typography>
          <Typography
            variant="caption"
            noWrap
            sx={{
              color: "text.disabled",
              display: 'block'
            }}>
            @{user.handle}
          </Typography>
        </Box>

        <Divider sx={{ my: 0.75 }} />

        {items.map(({ label, icon: Icon, to }) => (
          <MenuItem
            key={to}
            onClick={() => {
              setAnchorEl(null)
              navigate(to)
            }}
          >
            <ListItemIcon sx={{ minWidth: 30, color: 'text.secondary' }}>
              <Icon size={16} />
            </ListItemIcon>
            {label}
          </MenuItem>
        ))}

        <Divider sx={{ my: 0.75 }} />

        <MenuItem onClick={() => setAnchorEl(null)} sx={{ color: 'error.main' }}>
          <ListItemIcon sx={{ minWidth: 30, color: 'error.main' }}>
            <LuLogOut size={16} />
          </ListItemIcon>
          Sair
        </MenuItem>
      </Menu>
    </>
  );
}

/** Barra superior: busca, tema, notificações e conta. */
export function Topbar({ onOpenDrawer }) {
  const { mode, toggleMode } = useColorMode()

  return (
    <Box
      component="header"
      sx={(theme) => ({
        position: 'sticky',
        top: 0,
        zIndex: theme.zIndex.appBar,
        height: layout.topbarHeight,
        display: 'flex',
        alignItems: 'center',
        gap: 1.5,
        px: { xs: 2, sm: 3 },
        borderBottom: '1px solid',
        borderColor: 'divider',
        bgcolor: alpha(theme.palette.background.default, 0.82),
        backdropFilter: 'blur(12px)',
      })}
    >
      <IconButton
        onClick={onOpenDrawer}
        sx={{ display: { lg: 'none' }, color: 'text.secondary' }}
        aria-label="Abrir menu de navegação"
      >
        <LuMenu size={20} />
      </IconButton>
      <Box sx={{ flex: { xs: 1, md: 'unset' }, minWidth: 0 }}>
        <SearchBar placeholder="Buscar cursos, aulas, tópicos…" />
      </Box>
      <Box sx={{ flex: 1, display: { xs: 'none', md: 'block' } }} />
      <Stack
        direction="row"
        spacing={0.25}
        sx={{
          alignItems: "center",
          flexShrink: 0
        }}>
        <Tooltip title={mode === 'dark' ? 'Tema claro' : 'Tema escuro'}>
          <IconButton onClick={toggleMode} sx={{ color: 'text.secondary' }} aria-label="Alternar tema">
            {mode === 'dark' ? <LuSun size={19} /> : <LuMoon size={19} />}
          </IconButton>
        </Tooltip>

        <NotificationMenu />
        <UserMenu />
      </Stack>
    </Box>
  );
}
