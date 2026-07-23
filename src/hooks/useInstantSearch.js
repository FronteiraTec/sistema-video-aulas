import { useEffect, useRef, useState } from 'react'
import { search } from '../services/searchService'
import { useDebouncedValue } from './useDebouncedValue'

const MIN_LENGTH = 2

/**
 * Busca instantânea com debounce.
 *
 * O estado guarda os resultados junto do termo que os produziu. Assim
 * "carregando" é derivado da comparação entre o termo atual e o termo já
 * respondido — sem precisar sincronizar um booleano dentro do efeito.
 */
export function useInstantSearch(query, { limit = 8, minLength = MIN_LENGTH } = {}) {
  const debouncedTerm = useDebouncedValue(query.trim(), 220)
  const [answered, setAnswered] = useState({ term: '', results: [] })
  const requestId = useRef(0)

  const isActive = query.trim().length >= minLength
  const isTermReady = debouncedTerm.length >= minLength

  useEffect(() => {
    if (!isTermReady) return undefined

    const id = ++requestId.current
    let cancelled = false

    search(debouncedTerm, limit)
      .then((results) => {
        if (!cancelled && id === requestId.current) setAnswered({ term: debouncedTerm, results })
      })
      .catch(() => {
        if (!cancelled && id === requestId.current) setAnswered({ term: debouncedTerm, results: [] })
      })

    return () => {
      cancelled = true
    }
  }, [debouncedTerm, limit, isTermReady])

  const isAnswered = isTermReady && answered.term === debouncedTerm
  const loading = isActive && !isAnswered

  return {
    // Mantemos os resultados anteriores em tela enquanto a próxima busca chega.
    results: isActive ? answered.results : [],
    loading,
    isActive,
    isEmpty: isActive && isAnswered && answered.results.length === 0,
  }
}
