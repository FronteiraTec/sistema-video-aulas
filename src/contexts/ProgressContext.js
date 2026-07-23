import { createContext, useContext } from 'react'

export const ProgressContext = createContext(null)

export const useProgress = () => {
  const context = useContext(ProgressContext)
  if (!context) throw new Error('useProgress precisa estar dentro de <ProgressProvider>.')
  return context
}
