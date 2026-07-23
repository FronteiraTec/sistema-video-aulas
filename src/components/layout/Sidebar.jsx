import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import Tooltip from '@mui/material/Tooltip'
import Chip from '@mui/material/Chip'
import Divider from '@mui/material/Divider'
import IconButton from '@mui/material/IconButton'
import { alpha } from '@mui/material/styles'
import { motion } from 'framer-motion'
import { NavLink, Link as RouterLink } from 'react-router-dom'
import { LuFlame, LuPanelLeftClose, LuPanelLeft, LuArrowRight } from 'react-icons/lu'

import { Logo } from './Logo'
import { UserAvatar } from '../common/UserAvatar'
import { ProgressBar } from '../common/ProgressBar'
import { navigationSections } from '../../routes/navigation'
import { useUser } from '../../contexts/UserContext'
import { useProgress } from '../../contexts/ProgressContext'
import { db } from '../../services/db'
import { layout } from '../../styles/tokens'

/** Item de navegação com indicador animado do estado ativo. */
function NavItem({ item, collapsed, onNavigate }) {
  const { icon: Icon, label, to, end, badge } = item

  return (
    <Tooltip title={collapsed ? label : ''} placement="right">
      <Box
        component={NavLink}
        to={to}
        end={end}
        onClick={onNavigate}
        sx={(theme) => ({
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          gap: 1.5,
          height: 40,
          px: collapsed ? 0 : 1.5,
          justifyContent: collapsed ? 'center' : 'flex-start',
          borderRadius: `${theme.custom.radii.sm + 2}px`,
          color: theme.palette.text.secondary,
          fontSize: '0.875rem',
          fontWeight: 500,
          transition: 'color .18s ease, background-color .18s ease',
          '&:hover': { color: theme.palette.text.primary, backgroundColor: alpha(theme.palette.text.primary, 0.04) },
          '&.active': {
            color: theme.palette.primary.main,
            backgroundColor: theme.custom.primarySoft,
            fontWeight: 600,
          },
          '&.active .nav-indicator': { opacity: 1 },
        })}
      >
        <Box
          className="nav-indicator"
          sx={{
            position: 'absolute',
            left: -10,
            width: 3,
            height: 18,
            borderRadius: 999,
            bgcolor: 'primary.main',
            opacity: 0,
            transition: 'opacity .2s ease',
          }}
        />

        <Icon size={18} style={{ flexShrink: 0 }} />

        {!collapsed && (
          <>
            <Box component="span" sx={{ flex: 1, minWidth: 0 }}>
              {label}
            </Box>
            {badge && (
              <Chip
                label={badge}
                size="small"
                sx={(theme) => ({
                  height: 19,
                  fontSize: '0.625rem',
                  fontWeight: 700,
                  color: theme.palette.secondary.main,
                  bgcolor: alpha(theme.palette.secondary.main, 0.14),
                })}
              />
            )}
          </>
        )}
      </Box>
    </Tooltip>
  )
}

/** Cartão de sequência de estudos no rodapé da sidebar. */
function StreakCard() {
  const { totalCompleted } = useProgress()
  const { streakDays, weeklyGoalMinutes, minutesThisWeek } = db.stats.user
  const goalPercent = Math.min(100, (minutesThisWeek / weeklyGoalMinutes) * 100)

  return (
    <Box
      component={RouterLink}
      to="/dashboard"
      sx={(theme) => ({
        display: 'block',
        p: 2,
        borderRadius: `${theme.custom.radii.md}px`,
        border: '1px solid',
        borderColor: 'divider',
        bgcolor: theme.custom.surface,
        transition: 'border-color .2s ease',
        '&:hover': { borderColor: theme.custom.borderStrong },
        '&:hover .streak-arrow': { transform: 'translateX(3px)' },
      })}
    >
      <Stack direction="row" spacing={1} sx={{
        alignItems: "center"
      }}>
        <Box sx={{ color: 'secondary.main', display: 'grid', placeItems: 'center' }}>
          <LuFlame size={16} />
        </Box>
        <Typography
          variant="subtitle2"
          sx={{
            color: "text.primary",
            flex: 1
          }}>
          {streakDays} dias seguidos
        </Typography>
        <Box
          className="streak-arrow"
          sx={{ color: 'text.disabled', display: 'grid', placeItems: 'center', transition: 'transform .2s ease' }}
        >
          <LuArrowRight size={13} />
        </Box>
      </Stack>
      <ProgressBar value={goalPercent} height={5} sx={{ mt: 1.5 }} />
      <Typography
        variant="caption"
        sx={{
          color: "text.secondary",
          display: 'block',
          mt: 1
        }}>
        {totalCompleted} aulas concluídas · meta semanal em {Math.round(goalPercent)}%
      </Typography>
    </Box>
  );
}

/**
 * Conteúdo da barra lateral. É reaproveitado tanto na versão fixa (desktop)
 * quanto dentro do Drawer (mobile).
 */
export function Sidebar({ collapsed = false, onToggleCollapse, onNavigate, showCollapseButton = true }) {
  const { user } = useUser()

  return (
    <Stack sx={{ height: '100%', width: '100%', overflow: 'hidden' }}>
      <Stack
        direction="row"
        sx={{
          alignItems: "center",
          justifyContent: collapsed ? 'center' : 'space-between',
          height: layout.topbarHeight,
          px: collapsed ? 1 : 2.5,
          flexShrink: 0
        }}>
        <Logo compact={collapsed} />

        {showCollapseButton && !collapsed && (
          <Tooltip title="Recolher menu">
            <IconButton size="small" onClick={onToggleCollapse} sx={{ color: 'text.disabled' }}>
              <LuPanelLeftClose size={17} />
            </IconButton>
          </Tooltip>
        )}
      </Stack>
      {showCollapseButton && collapsed && (
        <Tooltip title="Expandir menu" placement="right">
          <IconButton size="small" onClick={onToggleCollapse} sx={{ color: 'text.disabled', mx: 'auto', mb: 1 }}>
            <LuPanelLeft size={17} />
          </IconButton>
        </Tooltip>
      )}
      <Stack
        component="nav"
        spacing={3}
        sx={{ flex: 1, overflowY: 'auto', overflowX: 'hidden', px: collapsed ? 1.5 : 2.5, py: 1 }}
      >
        {navigationSections.map((section) => (
          <Box key={section.id}>
            {!collapsed && (
              <Typography
                variant="overline"
                sx={{
                  color: "text.disabled",
                  display: 'block',
                  px: 1.5,
                  mb: 1
                }}>
                {section.label}
              </Typography>
            )}

            <Stack component={motion.div} spacing={0.375}>
              {section.items.map((item) => (
                <NavItem key={item.to} item={item} collapsed={collapsed} onNavigate={onNavigate} />
              ))}
            </Stack>
          </Box>
        ))}
      </Stack>
      {!collapsed && (
        <Box sx={{ px: 2.5, pb: 2, flexShrink: 0 }}>
          <StreakCard />
        </Box>
      )}
      <Divider />
      <Stack
        component={RouterLink}
        to="/perfil"
        onClick={onNavigate}
        direction="row"
        spacing={1.5}
        sx={{
          alignItems: "center",
          p: collapsed ? 1.5 : 2,
          justifyContent: collapsed ? 'center' : 'flex-start',
          flexShrink: 0,
          transition: 'background-color .18s ease',
          '&:hover': { bgcolor: (theme) => alpha(theme.palette.text.primary, 0.04) }
        }}>
        <UserAvatar user={user} size={34} />
        {!collapsed && (
          <Box sx={{ minWidth: 0 }}>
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
              {user.title}
            </Typography>
          </Box>
        )}
      </Stack>
    </Stack>
  );
}
