import { HashRouter } from 'react-router-dom'

import { AppRoutes } from './routes'
import { ColorModeProvider } from './contexts/ColorModeProvider'
import { UserProvider } from './contexts/UserProvider'
import { ProgressProvider } from './contexts/ProgressProvider'

/**
 * O site é 100% estático e publicado no GitHub Pages, onde não existe
 * fallback de servidor para rotas. Por isso usamos HashRouter: qualquer URL
 * compartilhada continua abrindo direto na página certa.
 */
export default function App() {
  return (
    <ColorModeProvider>
      <UserProvider>
        <ProgressProvider>
          <HashRouter>
            <AppRoutes />
          </HashRouter>
        </ProgressProvider>
      </UserProvider>
    </ColorModeProvider>
  )
}
