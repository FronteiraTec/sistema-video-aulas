import { useCallback, useState } from 'react'

/**
 * useState persistido em localStorage, tolerante a ambientes sem acesso.
 * Assim como o useState, aceita uma função como valor inicial preguiçoso.
 */
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    const fallback = () => (typeof initialValue === 'function' ? initialValue() : initialValue)

    try {
      const stored = localStorage.getItem(key)
      return stored !== null ? JSON.parse(stored) : fallback()
    } catch {
      return fallback()
    }
  })

  const update = useCallback(
    (next) => {
      setValue((current) => {
        const resolved = typeof next === 'function' ? next(current) : next
        try {
          localStorage.setItem(key, JSON.stringify(resolved))
        } catch {
          // Modo privado ou storage cheio: mantemos apenas em memória.
        }
        return resolved
      })
    },
    [key],
  )

  return [value, update]
}
