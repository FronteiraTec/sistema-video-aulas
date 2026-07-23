import { createContext, useContext } from 'react'

export const ColorModeContext = createContext({
  mode: 'light',
  toggleMode: () => {},
  setMode: () => {},
})

export const useColorMode = () => useContext(ColorModeContext)
