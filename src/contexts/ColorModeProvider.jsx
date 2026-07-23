import { useMemo } from 'react'
import { ThemeProvider } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'
import useMediaQuery from '@mui/material/useMediaQuery'
import { ColorModeContext } from './ColorModeContext'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { createAppTheme } from '../styles/theme'

/**
 * Alterna entre tema claro e escuro. A preferência do sistema é usada apenas
 * na primeira visita; depois disso vale a escolha do usuário.
 */
export function ColorModeProvider({ children }) {
  const prefersDark = useMediaQuery('(prefers-color-scheme: dark)', { noSsr: true })
  const [stored, setStored] = useLocalStorage('aula:color-mode', null)

  const mode = stored ?? (prefersDark ? 'dark' : 'light')
  const theme = useMemo(() => createAppTheme(mode), [mode])

  const value = useMemo(
    () => ({
      mode,
      setMode: setStored,
      toggleMode: () => setStored(mode === 'dark' ? 'light' : 'dark'),
    }),
    [mode, setStored],
  )

  return (
    <ColorModeContext.Provider value={value}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </ColorModeContext.Provider>
  )
}
