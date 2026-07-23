import { Suspense, useEffect, useState } from 'react'
import Box from '@mui/material/Box'
import Drawer from '@mui/material/Drawer'
import LinearProgress from '@mui/material/LinearProgress'
import { AnimatePresence } from 'framer-motion'
import { Outlet, useLocation } from 'react-router-dom'

import { Sidebar } from '../components/layout/Sidebar'
import { Topbar } from '../components/layout/Topbar'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { layout } from '../styles/tokens'

/** Volta ao topo a cada mudança de rota. */
function useScrollReset(pathname) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])
}

/**
 * Estrutura principal: sidebar fixa no desktop, Drawer no mobile,
 * topbar fixa e área de conteúdo com transição entre páginas.
 */
export function MainLayout() {
  const location = useLocation()
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [collapsed, setCollapsed] = useLocalStorage('aula:sidebar-collapsed', false)

  useScrollReset(location.pathname)

  const sidebarWidth = collapsed ? layout.sidebarCollapsedWidth : layout.sidebarWidth

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
      {/* Sidebar fixa — a partir de lg */}
      <Box
        component="aside"
        sx={{
          display: { xs: 'none', lg: 'block' },
          width: sidebarWidth,
          flexShrink: 0,
          position: 'fixed',
          inset: '0 auto 0 0',
          zIndex: (theme) => theme.zIndex.appBar + 1,
          borderRight: '1px solid',
          borderColor: 'divider',
          bgcolor: 'background.paper',
          transition: 'width .28s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        <Sidebar collapsed={collapsed} onToggleCollapse={() => setCollapsed((value) => !value)} />
      </Box>

      {/* Drawer — mobile e tablet */}
      <Drawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        sx={{ display: { lg: 'none' } }}
        slotProps={{ paper: { sx: { width: layout.sidebarWidth, bgcolor: 'background.paper' } } }}
      >
        <Sidebar showCollapseButton={false} onNavigate={() => setDrawerOpen(false)} />
      </Drawer>

      <Box
        sx={{
          flex: 1,
          minWidth: 0,
          ml: { lg: `${sidebarWidth}px` },
          transition: 'margin-left .28s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        <Topbar onOpenDrawer={() => setDrawerOpen(true)} />

        <Suspense fallback={<LinearProgress sx={{ height: 2 }} />}>
          <AnimatePresence mode="wait">
            <Outlet key={location.pathname} />
          </AnimatePresence>
        </Suspense>
      </Box>
    </Box>
  )
}
